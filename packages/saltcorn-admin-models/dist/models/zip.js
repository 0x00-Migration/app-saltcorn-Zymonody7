/**
 * Building a zip file on a worker thread.
 *
 * Zipping is CPU-bound, so doing it on the main thread would block the event
 * loop for the whole duration of a backup, which is why this used to shell
 * out to the system `zip` executable. A worker thread gives the same
 * non-blocking behaviour without depending on anything being installed on the
 * host. (Reading is a different matter - see zip-extract.ts.)
 *
 * The archive is streamed, never assembled in memory: entries are compressed
 * and written out as they are added (see zip-writer.ts), so a backup of a
 * file store far larger than RAM works. Content generated in the main thread
 * (pack.json, table dumps, config) is handed over a buffer at a time, while
 * files already on disk are only named - the worker streams them itself.
 *
 * @category saltcorn-admin-models
 * @module models/zip
 */
import { Worker } from "worker_threads";
import { PassThrough } from "stream";
const workerURL = new URL("./zip-worker.js", import.meta.url);
/**
 * A worker thread running zip-worker.js, with a promise-per-message
 * request/response protocol on top of it.
 */
class ZipWorker {
    constructor() {
        this.seq = 0;
        this.pending = new Map();
        this.worker = new Worker(workerURL);
        this.worker.on("message", (msg) => {
            if (msg?.type === "chunk")
                return this.takeChunk(msg.data);
            if (msg?.type === "chunkEnd")
                return this.sink?.end();
            const waiter = this.pending.get(msg.id);
            if (!waiter)
                return;
            this.pending.delete(msg.id);
            if (msg.ok)
                waiter.resolve(msg.result);
            else
                waiter.reject(new Error(msg.error));
        });
        this.worker.on("error", (e) => this.fail(e));
        this.worker.on("exit", (code) => {
            if (this.pending.size)
                this.fail(new Error(`zip worker stopped with exit code ${code}`));
        });
    }
    /**
     * Take a chunk of the archive and acknowledge it once the consumer has
     * room for more. The worker sends the next chunk only after the
     * acknowledgement, so a slow upload slows the whole pipeline down rather
     * than filling memory.
     */
    takeChunk(data) {
        const sink = this.sink;
        if (!sink || sink.destroyed)
            return this.abandon(new Error("Zip output stream was closed"));
        const ack = () => this.worker.postMessage({ cmd: "chunkAck" });
        if (sink.write(Buffer.from(data.buffer, data.byteOffset, data.byteLength)))
            ack();
        else
            sink.once("drain", ack);
    }
    fail(e) {
        this.dead = e;
        for (const waiter of this.pending.values())
            waiter.reject(e);
        this.pending.clear();
        this.sink?.destroy(e);
    }
    /**
     * The output went away - a failed upload, a browser that closed the
     * connection. Stop the worker rather than leaving it blocked forever on an
     * acknowledgement that is never coming.
     */
    abandon(e) {
        if (this.dead)
            return;
        this.fail(e);
        this.worker.terminate();
    }
    /**
     * Send a request and wait for its reply.
     *
     * Content buffers are copied, not transferred. Transferring would save the
     * copy, but the buffer belongs to whoever passed it in: a producer that
     * fills and reuses one buffer - which a Readable is free to do - would find
     * it detached under it, and would go on writing zero-length chunks with no
     * error anywhere. The copy is a memcpy against a deflate; it does not show.
     */
    send(req) {
        if (this.dead)
            return Promise.reject(this.dead);
        const id = ++this.seq;
        const message = { ...req, id };
        return new Promise((resolve, reject) => {
            this.pending.set(id, { resolve, reject });
            this.worker.postMessage(message);
        });
    }
    /** Start collecting the archive bytes the worker sends us */
    openSink() {
        const sink = new PassThrough();
        // a consumer that fails takes the sink down with it; keep a listener of
        // our own so that never becomes an unhandled error event, and stop
        // producing bytes nobody is going to read
        sink.on("error", (e) => this.abandon(e));
        this.sink = sink;
        return sink;
    }
    async close() {
        await this.worker.terminate();
    }
}
/**
 * Builds a zip file, one entry at a time, on a worker thread.
 *
 * `finish` completes the archive and shuts the worker down; the builder
 * cannot be used afterwards.
 */
export class ZipBuilder {
    constructor(worker, stream) {
        this.closed = false;
        this.worker = worker;
        this.stream = stream;
    }
    static async begin(start, stream) {
        const worker = new ZipWorker();
        const readable = stream?.(worker);
        const builder = new ZipBuilder(worker, readable);
        try {
            await start(worker);
        }
        catch (e) {
            await builder.discard(e);
            throw e;
        }
        return builder;
    }
    /**
     * Build an archive at a path on disk. It is written where it belongs -
     * writing it elsewhere and moving it would fail across filesystems.
     *
     * @param password if non-empty, entries are encrypted with the traditional
     *   zip password scheme, as the system `zip -P` did
     */
    static async toFile(path, password) {
        return await ZipBuilder.begin((worker) => worker.send({ cmd: "beginFile", path, password: password || undefined }));
    }
    /**
     * Build an archive into a readable stream, for destinations written over
     * the network (S3, SFTP) or straight to a browser, so that no copy is made
     * on the local disk. Read `stream` while adding entries: the archive is
     * produced as it is consumed.
     */
    static async toStream(password) {
        return await ZipBuilder.begin((worker) => worker.send({ cmd: "beginStream", password: password || undefined }), (worker) => worker.openSink());
    }
    /** Add an entry from content held in memory */
    async addBuffer(entryName, data) {
        await this.worker.send({ cmd: "addBuffer", entryName, data });
    }
    /** Add an entry from a file on disk. The worker streams it. */
    async addLocalFile(entryName, localPath) {
        await this.worker.send({ cmd: "addLocalFile", entryName, localPath });
    }
    /**
     * Add an entry from a stream of content produced in the main thread, for
     * content too large to want as one buffer - a table dump, say. Each chunk
     * is acknowledged before the next is sent, so the producer runs no faster
     * than the archive is written.
     */
    async addStream(entryName, source) {
        await this.worker.send({ cmd: "beginEntry", entryName });
        for await (const chunk of source)
            await this.worker.send({ cmd: "entryChunk", data: chunk });
        await this.worker.send({ cmd: "endEntry" });
    }
    /** Add a directory entry. A trailing slash is added if missing. */
    async addDirectory(entryName) {
        await this.worker.send({ cmd: "addDirectory", entryName });
    }
    /** Complete the archive and close the worker */
    async finish() {
        try {
            await this.worker.send({ cmd: "finish" });
        }
        catch (e) {
            await this.discard(e);
            throw e;
        }
        this.closed = true;
        await this.worker.close();
    }
    /**
     * Abandon a half-built archive and close the worker. Any consumer of
     * `stream` is failed too, so a partial archive is never mistaken for a
     * complete one.
     */
    async discard(cause) {
        if (this.closed)
            return;
        this.closed = true;
        this.stream?.destroy(cause instanceof Error ? cause : new Error("Zip archive abandoned"));
        await this.worker.close();
    }
}
//# sourceMappingURL=zip.js.map