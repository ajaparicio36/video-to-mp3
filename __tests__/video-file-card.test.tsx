import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VideoFileCard } from "@/components/video-file-card";
import type { VideoFile } from "@/lib/file-utils";

describe("VideoFileCard", () => {
  const mockOnRemove = jest.fn();
  const baseVideoFile: VideoFile = {
    id: "test-id",
    file: new File(["content"], "test-video.mp4", { type: "video/mp4" }),
    status: "pending",
    progress: 0,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render video file information", () => {
    render(<VideoFileCard videoFile={baseVideoFile} onRemove={mockOnRemove} />);

    expect(screen.getByText("test-video.mp4")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("should display pending status", () => {
    render(<VideoFileCard videoFile={baseVideoFile} onRemove={mockOnRemove} />);

    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("should display converting status with progress", () => {
    const convertingFile: VideoFile = {
      ...baseVideoFile,
      status: "converting",
      progress: 45,
    };

    render(
      <VideoFileCard videoFile={convertingFile} onRemove={mockOnRemove} />
    );

    expect(screen.getByText("Converting...")).toBeInTheDocument();
    expect(screen.getByText("45% converted")).toBeInTheDocument();
  });

  it("should display completed status", () => {
    const completedFile: VideoFile = {
      ...baseVideoFile,
      status: "completed",
      progress: 100,
      mp3Blob: new Blob(["audio"], { type: "audio/mpeg" }),
    };

    render(<VideoFileCard videoFile={completedFile} onRemove={mockOnRemove} />);

    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  it("should display error status with message", () => {
    const errorFile: VideoFile = {
      ...baseVideoFile,
      status: "error",
      error: "Conversion failed",
    };

    render(<VideoFileCard videoFile={errorFile} onRemove={mockOnRemove} />);

    expect(screen.getByText("Error")).toBeInTheDocument();
    expect(screen.getByText("Conversion failed")).toBeInTheDocument();
  });

  it("should call onRemove when remove button is clicked", async () => {
    render(<VideoFileCard videoFile={baseVideoFile} onRemove={mockOnRemove} />);

    const removeButton = screen.getByRole("button");
    await userEvent.click(removeButton);

    expect(mockOnRemove).toHaveBeenCalledWith("test-id");
  });

  it("should disable remove button during conversion", () => {
    const convertingFile: VideoFile = {
      ...baseVideoFile,
      status: "converting",
      progress: 50,
    };

    render(
      <VideoFileCard videoFile={convertingFile} onRemove={mockOnRemove} />
    );

    const removeButton = screen.getByRole("button");
    expect(removeButton).toBeDisabled();
  });

  it("should display file size", () => {
    const fileWithSize = new File(["a".repeat(1024 * 1024)], "test.mp4", {
      type: "video/mp4",
    });
    const videoFile: VideoFile = {
      ...baseVideoFile,
      file: fileWithSize,
    };

    render(<VideoFileCard videoFile={videoFile} onRemove={mockOnRemove} />);

    // The file size should be displayed
    expect(
      screen.getByText(/\d+(\.\d+)?\s+(Bytes|KB|MB|GB)/)
    ).toBeInTheDocument();
  });
});
