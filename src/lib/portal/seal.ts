import { promises as fs } from "fs";
import path from "path";

/**
 * Owner signature + company stamp (transparent PNG), read from DATA_DIR/seal.png at runtime.
 * It is deliberately NOT in the repository: the repo is public and anyone could copy a signature from it.
 * Put the file in the private data folder (on the server: the `uuo-data` volume, mounted at /data).
 */
export async function loadSeal(): Promise<{ src: string; ratio: number } | null> {
  try {
    const buf = await fs.readFile(path.join(process.env.DATA_DIR || path.join(process.cwd(), ".data"), "seal.png"));
    // PNG header: width/height are big-endian 32-bit ints at byte 16 and 20.
    return { src: `data:image/png;base64,${buf.toString("base64")}`, ratio: buf.readUInt32BE(16) / buf.readUInt32BE(20) };
  } catch {
    return null;
  }
}
