import fs from "fs";
import { createWriteStream } from "fs";
import fsExtra from "fs-extra";
import { tmpName } from "tmp-promise";
import { execFileSync } from "child_process";
import { extract } from "tar";
import { join } from "path";
import { get } from "https";
import npmFetch from "npm-registry-fetch";
import { HttpsProxyAgent } from "https-proxy-agent";
const { rm } = fs.promises;
const { mkdir, pathExists } = fsExtra;
export const getFetchProxyOptions = () => {
    if (process.env["HTTPS_PROXY"]) {
        const agent = new HttpsProxyAgent(process.env["HTTPS_PROXY"]);
        return { agent };
    }
    else
        return {};
};
export const downloadFromGithub = async (plugin, rootFolder, pluginDir) => {
    const tarballUrl = `https://api.github.com/repos/${plugin.location}/tarball`;
    const fileName = plugin.name.split("/").pop();
    const filePath = await loadTarball(rootFolder, tarballUrl, fileName);
    await mkdir(pluginDir, { recursive: true });
    await extractTarball(filePath, pluginDir);
};
export const downloadFromNpm = async (plugin, rootFolder, pluginDir, pckJson) => {
    const pkgInfo = await npmFetch.json(`https://registry.npmjs.org/${plugin.location}`, getFetchProxyOptions());
    const keys = Object.keys(pkgInfo.versions);
    const latest = keys[keys.length - 1];
    const vToInstall = plugin.version && plugin.version !== "latest" ? plugin.version : latest;
    if (pckJson && pckJson.version === vToInstall)
        return false;
    else {
        const tarballUrl = pkgInfo.versions[vToInstall].dist.tarball;
        const fileName = plugin.name.split("/").pop();
        const filePath = await loadTarball(rootFolder, tarballUrl, fileName);
        await mkdir(pluginDir, { recursive: true });
        await extractTarball(filePath, pluginDir);
        return true;
    }
};
export const loadTarball = (rootFolder, url, name) => {
    const options = {
        headers: {
            "User-Agent": "request",
        },
        ...getFetchProxyOptions(),
    };
    const writeTarball = async (res) => {
        const filePath = join(rootFolder, "plugins_folder", `${name}.tar.gz`);
        const stream = createWriteStream(filePath);
        res.pipe(stream);
        return new Promise((resolve, reject) => {
            stream.on("finish", () => {
                stream.close();
                resolve(filePath);
            });
            stream.on("error", (err) => {
                stream.close();
                reject(err);
            });
        });
    };
    return new Promise((resolve, reject) => {
        get(url, options, async (res) => {
            if (res.statusCode === 302) {
                get(res.headers.location, options, async (redirect) => {
                    if (redirect.statusCode === 200) {
                        const filePath = await writeTarball(redirect);
                        resolve(filePath);
                    }
                    else
                        reject(new Error(`Error downloading tarball from ${url}: http code ${redirect.statusCode}`));
                });
            }
            else if (res.statusCode !== 200)
                reject(new Error(`Error downloading tarball from ${url}: http code ${res.statusCode}`));
            else {
                const filePath = await writeTarball(res);
                resolve(filePath);
            }
        }).on("error", (err) => {
            reject(err);
        });
    });
};
/**
 * Git pull or clone
 * @param plugin
 */
export const gitPullOrClone = async (plugin, pluginDir) => {
    let keyfnm, setKey = [
        "-c",
        `core.sshCommand="ssh -oBatchMode=yes -o 'StrictHostKeyChecking no'"`,
    ];
    if (plugin.deploy_private_key) {
        keyfnm = await tmpName();
        await fs.promises.writeFile(keyfnm, plugin.deploy_private_key.replace(/[\r]+/g, "") + "\n", {
            mode: 0o600,
            encoding: "ascii",
        });
        setKey = [
            "-c",
            `core.sshCommand="ssh -oBatchMode=yes -o 'StrictHostKeyChecking no' -i ${keyfnm}"`,
        ];
    }
    if (fs.existsSync(pluginDir)) {
        execFileSync("git", [...setKey, "-C", pluginDir, "pull"]);
    }
    else {
        execFileSync("git", [...setKey, "clone", plugin.location, pluginDir]);
    }
    if (plugin.deploy_private_key && keyfnm)
        await fs.promises.unlink(keyfnm);
};
// version-independent decompression-bomb guard: caps total extracted
// bytes and entry count, on top of the tar@7 fix for the known CVE
export const MAX_TARBALL_ENTRIES = 100_000;
export const MAX_TARBALL_BYTES = 2 * 1024 * 1024 * 1024; // 2GB
// true once either running total crosses its cap. Pulled out as a plain
// function so tests can call it directly, with smaller caps if needed.
export const exceedsTarballLimits = (entryCount, totalBytes, maxEntries = MAX_TARBALL_ENTRIES, maxBytes = MAX_TARBALL_BYTES) => entryCount > maxEntries || totalBytes > maxBytes;
export const extractTarball = async (tarFile, destination, maxEntries = MAX_TARBALL_ENTRIES, maxBytes = MAX_TARBALL_BYTES) => {
    let entryCount = 0;
    let totalBytes = 0;
    let guardTripped = false;
    // throwing inside filter() crashes the process instead of rejecting this
    // promise, so it just stops writing and we throw after extract() returns.
    await extract({
        file: tarFile,
        cwd: destination,
        strip: 1,
        filter: (_path, entry) => {
            entryCount++;
            totalBytes += entry.size || 0;
            if (exceedsTarballLimits(entryCount, totalBytes, maxEntries, maxBytes)) {
                guardTripped = true;
                return false;
            }
            return true;
        },
    });
    if (guardTripped) {
        throw new Error(`Refusing to extract ${tarFile}: exceeds ${maxEntries} entries or ${maxBytes} bytes`);
    }
};
export const tarballExists = async (rootFolder, plugin) => {
    const fileName = `${plugin.name.split("/").pop()}.tar.gz`;
    return await pathExists(join(rootFolder, "plugins_folder", fileName));
};
export const removeTarball = async (rootFolder, plugin) => {
    const fileName = `${plugin.name.split("/").pop()}.tar.gz`;
    await rm(join(rootFolder, "plugins_folder", fileName));
};
//# sourceMappingURL=download_utils.js.map