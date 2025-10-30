"use client";

import { useCallback } from "react";
import { Upload, FileVideo } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadZoneProps {
  onFilesAdded: (files: File[]) => void;
  disabled?: boolean;
}

export function FileUploadZone({
  onFilesAdded,
  disabled,
}: FileUploadZoneProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      if (disabled) return;

      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        onFilesAdded(files);
      }
    },
    [onFilesAdded, disabled]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;

      const files = Array.from(e.target.files || []);
      if (files.length > 0) {
        onFilesAdded(files);
      }
      // Reset input to allow selecting the same file again
      e.target.value = "";
    },
    [onFilesAdded, disabled]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={cn(
        "relative rounded-xl border-2 border-dashed transition-all duration-200",
        "hover:border-primary/50 hover:bg-primary/5",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "cursor-pointer border-border",
        "bg-background"
      )}
    >
      <input
        type="file"
        multiple
        accept="video/*"
        onChange={handleFileInput}
        disabled={disabled}
        className="absolute inset-0 z-10 cursor-pointer opacity-0"
        aria-label="Upload video files"
      />
      <div className="flex flex-col items-center justify-center gap-4 px-8 py-16">
        <div className="rounded-full bg-primary/10 p-6">
          <Upload className="h-12 w-12 text-primary" />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-semibold">Drop your videos here</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            or click to browse files
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Supports MP4, WebM, MOV, AVI, MKV and more
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FileVideo className="h-4 w-4" />
          <span>Multiple files supported</span>
        </div>
      </div>
    </div>
  );
}
