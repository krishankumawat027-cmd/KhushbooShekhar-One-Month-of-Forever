import { readdir, open } from "node:fs/promises";
import path from "node:path";

const videoRoot = path.resolve("public/videos");
let verifiedVideos = 0;

async function verifyDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await verifyDirectory(filePath);
      continue;
    }

    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".mp4") continue;

    const file = await open(filePath, "r");
    const header = Buffer.alloc(8);
    let bytesRead;
    try {
      ({ bytesRead } = await file.read(header, 0, header.length, 0));
    } finally {
      await file.close();
    }

    if (bytesRead < 8 || header.toString("ascii", 4, 8) !== "ftyp") {
      const relativePath = path.relative(process.cwd(), filePath).split(path.sep).join("/");
      throw new Error(
        `${relativePath} is not an MP4 file. It may be an unhydrated Git LFS pointer. ` +
          "Enable Git LFS in Vercel project settings and redeploy.",
      );
    }

    verifiedVideos += 1;
  }
}

try {
  await verifyDirectory(videoRoot);
  if (verifiedVideos === 0) {
    throw new Error("No MP4 video files were found in public/videos.");
  }
  console.log(`Verified ${verifiedVideos} MP4 video file(s).`);
} catch (error) {
  console.error(`Video asset validation failed: ${error.message}`);
  process.exitCode = 1;
}
