import JSZip from "jszip";

export interface VideoFile {
  id: string;
  file: File;
  status: "pending" | "converting" | "completed" | "error";
  progress: number;
  mp3Blob?: Blob;
  error?: string;
}

export function createVideoFile(file: File): VideoFile {
  return {
    id: `${file.name}_${Date.now()}`,
    file,
    status: "pending",
    progress: 0,
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

export function getFileExtension(filename: string): string {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
}

export function removeFileExtension(filename: string): string {
  const lastDotIndex = filename.lastIndexOf(".");
  if (lastDotIndex === -1) return filename;
  return filename.substring(0, lastDotIndex);
}

export async function createZipFile(videoFiles: VideoFile[]): Promise<Blob> {
  const zip = new JSZip();

  for (const videoFile of videoFiles) {
    if (videoFile.mp3Blob && videoFile.status === "completed") {
      const mp3Name = `${removeFileExtension(videoFile.file.name)}.mp3`;
      zip.file(mp3Name, videoFile.mp3Blob);
    }
  }

  return await zip.generateAsync({ type: "blob" });
}

export function downloadFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const SUPPORTED_VIDEO_FORMATS = [
  "video/mp4",
  "video/webm",
  "video/ogg",
  "video/quicktime",
  "video/x-msvideo",
  "video/x-matroska",
  "video/avi",
  "video/mov",
];

export function isValidVideoFile(file: File): boolean {
  return (
    SUPPORTED_VIDEO_FORMATS.includes(file.type) ||
    /\.(mp4|webm|ogg|mov|avi|mkv)$/i.test(file.name)
  );
}
