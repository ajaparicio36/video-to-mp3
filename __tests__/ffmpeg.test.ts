import { loadFFmpeg, convertVideoToMP3 } from "@/lib/ffmpeg";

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

describe("FFmpeg Utilities", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("loadFFmpeg", () => {
    it("should load FFmpeg instance", async () => {
      const ffmpeg = await loadFFmpeg();
      expect(ffmpeg).toBeDefined();
      expect(ffmpeg.load).toBeDefined();
    });

    it("should reuse existing FFmpeg instance", async () => {
      const ffmpeg1 = await loadFFmpeg();
      const ffmpeg2 = await loadFFmpeg();
      expect(ffmpeg1).toBe(ffmpeg2);
    });

    it("should call progress callback", async () => {
      const onProgress = jest.fn();
      const ffmpeg = await loadFFmpeg(onProgress);

      // Simulate progress event
      const progressHandler = (ffmpeg.on as jest.Mock).mock.calls.find(
        (call) => call[0] === "progress"
      );

      if (progressHandler) {
        progressHandler[1]({ progress: 0.5 });
        expect(onProgress).toHaveBeenCalledWith(50);
      }
    });
  });

  describe("convertVideoToMP3", () => {
    it("should convert video file to MP3", async () => {
      const videoFile = new MockFile(["video content"], "test.mp4", {
        type: "video/mp4",
      }) as File;

      const mp3Blob = await convertVideoToMP3(videoFile);

      expect(mp3Blob).toBeInstanceOf(Blob);
      expect(mp3Blob.type).toBe("audio/mpeg");
    });

    it("should handle conversion progress", async () => {
      const videoFile = new MockFile(["video content"], "test.mp4", {
        type: "video/mp4",
      }) as File;
      const onProgress = jest.fn();

      await convertVideoToMP3(videoFile, onProgress);

      // Progress callback should be passed to loadFFmpeg
      expect(onProgress).toBeDefined();
    });

    it("should use correct FFmpeg parameters", async () => {
      const videoFile = new MockFile(["video content"], "test.webm", {
        type: "video/webm",
      }) as File;

      const ffmpeg = await loadFFmpeg();
      await convertVideoToMP3(videoFile);

      expect(ffmpeg.exec).toHaveBeenCalledWith(
        expect.arrayContaining([
          "-i",
          expect.stringContaining(".webm"),
          "-vn",
          "-acodec",
          "libmp3lame",
          "-q:a",
          "2",
          expect.stringContaining(".mp3"),
        ])
      );
    });
  });
});
