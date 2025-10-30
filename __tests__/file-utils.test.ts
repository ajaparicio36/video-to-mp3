import {
  formatFileSize,
  getFileExtension,
  removeFileExtension,
  isValidVideoFile,
  createVideoFile,
} from "@/lib/file-utils";

describe("File Utilities", () => {
  describe("formatFileSize", () => {
    it("should format bytes correctly", () => {
      expect(formatFileSize(0)).toBe("0 Bytes");
      expect(formatFileSize(1024)).toBe("1 KB");
      expect(formatFileSize(1048576)).toBe("1 MB");
      expect(formatFileSize(1073741824)).toBe("1 GB");
    });

    it("should handle decimal values", () => {
      expect(formatFileSize(1536)).toBe("1.5 KB");
      expect(formatFileSize(2621440)).toBe("2.5 MB");
    });
  });

  describe("getFileExtension", () => {
    it("should extract file extensions", () => {
      expect(getFileExtension("video.mp4")).toBe("mp4");
      expect(getFileExtension("document.test.pdf")).toBe("pdf");
      expect(getFileExtension("archive.tar.gz")).toBe("gz");
    });

    it("should return empty string for files without extension", () => {
      expect(getFileExtension("filename")).toBe("");
    });
  });

  describe("removeFileExtension", () => {
    it("should remove file extensions", () => {
      expect(removeFileExtension("video.mp4")).toBe("video");
      expect(removeFileExtension("my-video.webm")).toBe("my-video");
    });

    it("should handle multiple dots", () => {
      expect(removeFileExtension("archive.tar.gz")).toBe("archive.tar");
    });

    it("should return original name if no extension", () => {
      expect(removeFileExtension("filename")).toBe("filename");
    });
  });

  describe("isValidVideoFile", () => {
    it("should validate video MIME types", () => {
      const mp4File = new File([""], "video.mp4", { type: "video/mp4" });
      const webmFile = new File([""], "video.webm", { type: "video/webm" });
      expect(isValidVideoFile(mp4File)).toBe(true);
      expect(isValidVideoFile(webmFile)).toBe(true);
    });

    it("should validate video file extensions", () => {
      const aviFile = new File([""], "video.avi", { type: "" });
      const movFile = new File([""], "video.mov", { type: "" });
      expect(isValidVideoFile(aviFile)).toBe(true);
      expect(isValidVideoFile(movFile)).toBe(true);
    });

    it("should reject non-video files", () => {
      const pdfFile = new File([""], "document.pdf", {
        type: "application/pdf",
      });
      const txtFile = new File([""], "text.txt", { type: "text/plain" });
      expect(isValidVideoFile(pdfFile)).toBe(false);
      expect(isValidVideoFile(txtFile)).toBe(false);
    });
  });

  describe("createVideoFile", () => {
    it("should create a VideoFile object with correct defaults", () => {
      const file = new File(["content"], "test.mp4", { type: "video/mp4" });
      const videoFile = createVideoFile(file);

      expect(videoFile.file).toBe(file);
      expect(videoFile.status).toBe("pending");
      expect(videoFile.progress).toBe(0);
      expect(videoFile.id).toContain("test.mp4");
      expect(videoFile.mp3Blob).toBeUndefined();
      expect(videoFile.error).toBeUndefined();
    });

    it("should generate unique IDs", async () => {
      const file = new File(["content"], "test.mp4", { type: "video/mp4" });
      const videoFile1 = createVideoFile(file);

      // Wait a small amount to ensure different timestamps
      await new Promise((resolve) => setTimeout(resolve, 10));

      const videoFile2 = createVideoFile(file);

      expect(videoFile1.id).not.toBe(videoFile2.id);
    });
  });
});
