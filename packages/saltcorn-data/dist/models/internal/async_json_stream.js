// https://stackoverflow.com/a/37041949/19839414
// https://github.com/uhop/stream-json/issues/82#issuecomment-685289413
import streamPkg from "stream";
import streamChainPkg from "stream-chain";
import streamJsonPkg from "stream-json";
import streamArrayPkg from "stream-json/streamers/StreamArray.js";
import fs from "fs";
const { Writable } = streamPkg;
const { chain } = streamChainPkg;
const { parser } = streamJsonPkg;
const { streamArray } = streamArrayPkg;
export default async function async_json_stream(filename, asyncF) {
    class WriteToDB extends Writable {
        constructor(options) {
            super({ ...options, objectMode: true });
        }
        _write(chunk, encoding, callback) {
            // this is the stuff you need:
            asyncF(chunk.value)
                .then(() => callback(null))
                .catch((error) => callback(error));
        }
    }
    const writerToDB = new WriteToDB({});
    const pipeline = chain([
        fs.createReadStream(filename),
        parser(),
        streamArray(),
        writerToDB,
    ]);
    return await new Promise((resolve, reject) => {
        pipeline.on("end", () => {
            resolve();
        });
    });
}
//# sourceMappingURL=async_json_stream.js.map