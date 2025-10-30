import { FFmpeg } from "@ffmpeg/ffmpeg";
import { toBlobURL } from "@ffmpeg/util";

let ffmpegInstance: FFmpeg | null = null;

export async function loadFFmpeg(
  onProgress?: (progress: number) => void
): Promise<FFmpeg> {
  if (ffmpegInstance) {
    return ffmpegInstance;
  }

  const ffmpeg = new FFmpeg();

  ffmpeg.on("log", ({ message }) => {
    console.log(message);
  });

  ffmpeg.on("progress", ({ progress }) => {
    if (onProgress) {
      onProgress(Math.round(progress * 100));
    }
  });

  const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
  });

  ffmpegInstance = ffmpeg;
  return ffmpeg;
}

export async function convertVideoToMP3(
  videoFile: File,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const ffmpeg = await loadFFmpeg(onProgress);

  const inputFileName = `input_${Date.now()}.${videoFile.name
    .split(".")
    .pop()}`;
  const outputFileName = `output_${Date.now()}.mp3`;

  // Write input file to FFmpeg virtual file system
  const arrayBuffer = await videoFile.arrayBuffer();
  await ffmpeg.writeFile(inputFileName, new Uint8Array(arrayBuffer));

  // Convert to MP3 with high quality settings
  await ffmpeg.exec([
    "-i",
    inputFileName,
    "-vn", // No video
    "-acodec",
    "libmp3lame",
    "-q:a",
    "2", // High quality (0-9, lower is better)
    outputFileName,
  ]);

  // Read the output file
  const data = await ffmpeg.readFile(outputFileName);

  // Clean up
  await ffmpeg.deleteFile(inputFileName);
  await ffmpeg.deleteFile(outputFileName);

  // Convert Uint8Array to Blob
  const uint8Array = new Uint8Array(data as Uint8Array);
  return new Blob([uint8Array], { type: "audio/mpeg" });
}

export function getFFmpegInstance(): FFmpeg | null {
  return ffmpegInstance;
}
