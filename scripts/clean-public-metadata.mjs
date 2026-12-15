import { readdir, rm } from "node:fs/promises";
import { join } from "node:path";

async function removeFinderMetadata(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) {
            await removeFinderMetadata(path);
        } else if (entry.name === ".DS_Store") {
            await rm(path);
        }
    }
}

await removeFinderMetadata(join(process.cwd(), "public"));
