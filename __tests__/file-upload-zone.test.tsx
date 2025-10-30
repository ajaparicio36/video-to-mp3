import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileUploadZone } from "@/components/file-upload-zone";

describe("FileUploadZone", () => {
  const mockOnFilesAdded = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render upload zone", () => {
    render(<FileUploadZone onFilesAdded={mockOnFilesAdded} />);

    expect(screen.getByText("Drop your videos here")).toBeInTheDocument();
    expect(screen.getByText("or click to browse files")).toBeInTheDocument();
  });

  it("should handle file input change", async () => {
    render(<FileUploadZone onFilesAdded={mockOnFilesAdded} />);

    const file = new File(["content"], "test.mp4", { type: "video/mp4" });
    const input = screen.getByLabelText("Upload video files");

    await userEvent.upload(input, file);

    expect(mockOnFilesAdded).toHaveBeenCalledWith([file]);
  });

  it("should handle multiple files", async () => {
    render(<FileUploadZone onFilesAdded={mockOnFilesAdded} />);

    const files = [
      new File(["content1"], "test1.mp4", { type: "video/mp4" }),
      new File(["content2"], "test2.webm", { type: "video/webm" }),
    ];
    const input = screen.getByLabelText("Upload video files");

    await userEvent.upload(input, files);

    expect(mockOnFilesAdded).toHaveBeenCalledWith(files);
  });

  it("should be disabled when disabled prop is true", () => {
    render(<FileUploadZone onFilesAdded={mockOnFilesAdded} disabled={true} />);

    const input = screen.getByLabelText(
      "Upload video files"
    ) as HTMLInputElement;
    expect(input).toBeDisabled();
  });

  it("should not call onFilesAdded when disabled", async () => {
    render(<FileUploadZone onFilesAdded={mockOnFilesAdded} disabled={true} />);

    const file = new File(["content"], "test.mp4", { type: "video/mp4" });
    const input = screen.getByLabelText("Upload video files");

    await userEvent.upload(input, file);

    expect(mockOnFilesAdded).not.toHaveBeenCalled();
  });

  it("should handle drag and drop", () => {
    render(<FileUploadZone onFilesAdded={mockOnFilesAdded} />);

    const dropZone = screen
      .getByText("Drop your videos here")
      .closest("div")?.parentElement;
    expect(dropZone).toBeInTheDocument();

    const file = new File(["content"], "test.mp4", { type: "video/mp4" });
    const dropEvent = new Event("drop", { bubbles: true });
    Object.defineProperty(dropEvent, "dataTransfer", {
      value: { files: [file] },
    });

    if (dropZone) {
      dropZone.dispatchEvent(dropEvent);
    }
  });
});
