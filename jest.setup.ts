import "@testing-library/jest-dom";

// Mock FFmpeg for tests
jest.mock("@ffmpeg/ffmpeg", () => ({
  FFmpeg: jest.fn().mockImplementation(() => ({
    on: jest.fn(),
    load: jest.fn().mockResolvedValue(undefined),
    writeFile: jest.fn().mockResolvedValue(undefined),
    exec: jest.fn().mockResolvedValue(undefined),
    readFile: jest.fn().mockResolvedValue(new Uint8Array([1, 2, 3])),
    deleteFile: jest.fn().mockResolvedValue(undefined),
  })),
}));

jest.mock("@ffmpeg/util", () => ({
  toBlobURL: jest.fn().mockResolvedValue("blob:mock-url"),
}));

// Mock window.URL.createObjectURL
global.URL.createObjectURL = jest.fn(() => "blob:mock-url");
global.URL.revokeObjectURL = jest.fn();
