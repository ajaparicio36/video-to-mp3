import JSZip from "jszip";
import { createZipFile, downloadFile } from "@/lib/file-utils";
import type { VideoFile } from "@/lib/file-utils";

// Create a mock File class that supports arrayBuffer
class MockFile extends File {
  constructor(bits: BlobPart[], name: string, options?: FilePropertyBag) {
    super(bits, name, options);
  }

  async arrayBuffer(): Promise<ArrayBuffer> {
    const buffer = new ArrayBuffer(8);
    return buffer;
  }
}

describe("Integration Tests", () => {
  describe("ZIP File Creation and Download", () => {
    it("should create a ZIP file from multiple MP3 blobs", async () => {
      const videoFiles: VideoFile[] = [
        {
          id: "1",
          file: new File([""], "video1.mp4", { type: "video/mp4" }),
          status: "completed",
          progress: 100,
          mp3Blob: new Blob(["audio1"], { type: "audio/mpeg" }),
        },
        {
          id: "2",
          file: new File([""], "video2.webm", { type: "video/webm" }),
          status: "completed",
          progress: 100,
          mp3Blob: new Blob(["audio2"], { type: "audio/mpeg" }),
        },
      ];

      const zipBlob = await createZipFile(videoFiles);

      expect(zipBlob).toBeInstanceOf(Blob);
      expect(zipBlob.type).toBe("application/zip");

      // Verify ZIP contents
      const zip = await JSZip.loadAsync(zipBlob);
      const files = Object.keys(zip.files);

      expect(files).toContain("video1.mp3");
      expect(files).toContain("video2.mp3");
    });

    it("should exclude non-completed files from ZIP", async () => {
      const videoFiles: VideoFile[] = [
        {
          id: "1",
          file: new File([""], "video1.mp4", { type: "video/mp4" }),
          status: "completed",
          progress: 100,
          mp3Blob: new Blob(["audio1"], { type: "audio/mpeg" }),
        },
        {
          id: "2",
          file: new File([""], "video2.webm", { type: "video/webm" }),
          status: "pending",
          progress: 0,
        },
        {
          id: "3",
          file: new File([""], "video3.mov", { type: "video/quicktime" }),
          status: "error",
          progress: 50,
          error: "Conversion failed",
        },
      ];

      const zipBlob = await createZipFile(videoFiles);
      const zip = await JSZip.loadAsync(zipBlob);
      const files = Object.keys(zip.files);

      expect(files).toHaveLength(1);
      expect(files).toContain("video1.mp3");
    });

    it("should handle download file creation", () => {
      const blob = new Blob(["test content"], { type: "audio/mpeg" });
      const filename = "test.mp3";

      // Mock document methods
      const createElementSpy = jest.spyOn(document, "createElement");
      const appendChildSpy = jest.spyOn(document.body, "appendChild");
      const removeChildSpy = jest.spyOn(document.body, "removeChild");

      downloadFile(blob, filename);

      expect(createElementSpy).toHaveBeenCalledWith("a");
      expect(appendChildSpy).toHaveBeenCalled();
      expect(removeChildSpy).toHaveBeenCalled();
      expect(global.URL.createObjectURL).toHaveBeenCalledWith(blob);
      expect(global.URL.revokeObjectURL).toHaveBeenCalled();

      createElementSpy.mockRestore();
      appendChildSpy.mockRestore();
      removeChildSpy.mockRestore();
    });
  });

  describe("Complete Conversion Flow", () => {
    it("should handle the complete video to MP3 conversion workflow", async () => {
      // This is a simulation of the complete flow
      const videoFile = new MockFile(["video content"], "test.mp4", {
        type: "video/mp4",
      }) as File;

      // Step 1: Validate file
      const { isValidVideoFile } = await import("@/lib/file-utils");
      expect(isValidVideoFile(videoFile)).toBe(true);

      // Step 2: Create VideoFile object
      const { createVideoFile } = await import("@/lib/file-utils");
      const vf = createVideoFile(videoFile);
      expect(vf.status).toBe("pending");

      // Step 3: Simulate conversion (using mock)
      const { convertVideoToMP3 } = await import("@/lib/ffmpeg");
      const mp3Blob = await convertVideoToMP3(videoFile);
      expect(mp3Blob).toBeInstanceOf(Blob);

      // Step 4: Verify output format
      expect(mp3Blob.type).toBe("audio/mpeg");
    });
  });
});
