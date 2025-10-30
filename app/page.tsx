"use client";

import { useState, useCallback } from "react";
import { Download, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileUploadZone } from "@/components/file-upload-zone";
import { VideoFileCard } from "@/components/video-file-card";
import { Toaster, toast } from "sonner";
import { convertVideoToMP3 } from "@/lib/ffmpeg";
import {
  createVideoFile,
  createZipFile,
  downloadFile,
  removeFileExtension,
  isValidVideoFile,
  type VideoFile,
} from "@/lib/file-utils";

export default function Home() {
  const [videoFiles, setVideoFiles] = useState<VideoFile[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");

  const handleFilesAdded = useCallback((files: File[]) => {
    const validFiles = files.filter((file) => {
      if (!isValidVideoFile(file)) {
        toast.error(`${file.name} is not a supported video format`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    const newVideoFiles = validFiles.map(createVideoFile);
    setVideoFiles((prev) => [...prev, ...newVideoFiles]);
    toast.success(
      `Added ${validFiles.length} video${validFiles.length > 1 ? "s" : ""}`
    );
    setActiveTab("files");
  }, []);

  const handleRemoveFile = useCallback((id: string) => {
    setVideoFiles((prev) => prev.filter((vf) => vf.id !== id));
    toast.info("File removed");
  }, []);

  const handleClearAll = useCallback(() => {
    setVideoFiles([]);
    toast.info("All files cleared");
  }, []);

  const handleConvert = useCallback(async () => {
    if (videoFiles.length === 0) {
      toast.error("No files to convert");
      return;
    }

    setIsConverting(true);
    const filesToConvert = videoFiles.filter((vf) => vf.status === "pending");

    if (filesToConvert.length === 0) {
      toast.info("All files already converted");
      setIsConverting(false);
      return;
    }

    toast.info(
      `Converting ${filesToConvert.length} file${
        filesToConvert.length > 1 ? "s" : ""
      }...`
    );
    setActiveTab("files");

    for (const videoFile of filesToConvert) {
      try {
        // Update status to converting
        setVideoFiles((prev) =>
          prev.map((vf) =>
            vf.id === videoFile.id
              ? { ...vf, status: "converting" as const, progress: 0 }
              : vf
          )
        );

        // Convert the video
        const mp3Blob = await convertVideoToMP3(videoFile.file, (progress) => {
          setVideoFiles((prev) =>
            prev.map((vf) =>
              vf.id === videoFile.id ? { ...vf, progress } : vf
            )
          );
        });

        // Update status to completed
        setVideoFiles((prev) =>
          prev.map((vf) =>
            vf.id === videoFile.id
              ? { ...vf, status: "completed" as const, mp3Blob, progress: 100 }
              : vf
          )
        );

        toast.success(`${videoFile.file.name} converted successfully`);
      } catch (error) {
        console.error("Conversion error:", error);
        setVideoFiles((prev) =>
          prev.map((vf) =>
            vf.id === videoFile.id
              ? {
                  ...vf,
                  status: "error" as const,
                  error:
                    error instanceof Error
                      ? error.message
                      : "Conversion failed",
                }
              : vf
          )
        );
        toast.error(`Failed to convert ${videoFile.file.name}`);
      }
    }

    setIsConverting(false);
    toast.success("All conversions completed!");
    setActiveTab("download");
  }, [videoFiles]);

  const handleDownloadAll = useCallback(async () => {
    const completedFiles = videoFiles.filter((vf) => vf.status === "completed");

    if (completedFiles.length === 0) {
      toast.error("No converted files to download");
      return;
    }

    if (completedFiles.length === 1) {
      const file = completedFiles[0];
      if (file.mp3Blob) {
        const filename = `${removeFileExtension(file.file.name)}.mp3`;
        downloadFile(file.mp3Blob, filename);
        toast.success("Download started");
      }
    } else {
      toast.info("Creating ZIP file...");
      try {
        const zipBlob = await createZipFile(completedFiles);
        downloadFile(zipBlob, "converted-audio.zip");
        toast.success("ZIP download started");
      } catch (error) {
        console.error("ZIP creation error:", error);
        toast.error("Failed to create ZIP file");
      }
    }
  }, [videoFiles]);

  const handleDownloadSingle = useCallback((videoFile: VideoFile) => {
    if (videoFile.mp3Blob) {
      const filename = `${removeFileExtension(videoFile.file.name)}.mp3`;
      downloadFile(videoFile.mp3Blob, filename);
      toast.success("Download started");
    }
  }, []);

  const stats = {
    total: videoFiles.length,
    pending: videoFiles.filter((vf) => vf.status === "pending").length,
    converting: videoFiles.filter((vf) => vf.status === "converting").length,
    completed: videoFiles.filter((vf) => vf.status === "completed").length,
    error: videoFiles.filter((vf) => vf.status === "error").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Toaster richColors position="top-right" />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Video to MP3 Converter
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Convert your videos to high-quality MP3 audio files. Fast, secure,
            and completely free. All processing happens in your browser.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="upload">Upload</TabsTrigger>
                <TabsTrigger value="files">
                  Files {stats.total > 0 && `(${stats.total})`}
                </TabsTrigger>
                <TabsTrigger value="download">
                  Download {stats.completed > 0 && `(${stats.completed})`}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="mt-6">
                <FileUploadZone
                  onFilesAdded={handleFilesAdded}
                  disabled={isConverting}
                />
              </TabsContent>

              <TabsContent value="files" className="mt-6 space-y-4">
                {videoFiles.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <p className="text-muted-foreground">
                        No files added yet
                      </p>
                      <Button
                        variant="link"
                        onClick={() => setActiveTab("upload")}
                        className="mt-2"
                      >
                        Upload videos
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        {stats.total} file{stats.total !== 1 ? "s" : ""} added
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearAll}
                        disabled={isConverting}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Clear All
                      </Button>
                    </div>
                    {videoFiles.map((videoFile) => (
                      <VideoFileCard
                        key={videoFile.id}
                        videoFile={videoFile}
                        onRemove={handleRemoveFile}
                      />
                    ))}
                  </>
                )}
              </TabsContent>

              <TabsContent value="download" className="mt-6">
                {stats.completed === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <p className="text-muted-foreground">
                        No converted files yet
                      </p>
                      {stats.pending > 0 && (
                        <Button
                          variant="link"
                          onClick={handleConvert}
                          className="mt-2"
                        >
                          Start conversion
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {stats.completed} file
                              {stats.completed !== 1 ? "s" : ""} ready
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {stats.completed > 1
                                ? "Download as ZIP or individual files"
                                : "Ready to download"}
                            </p>
                          </div>
                          <Button onClick={handleDownloadAll} size="lg">
                            <Download className="mr-2 h-5 w-5" />
                            Download {stats.completed > 1 ? "All" : ""}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {videoFiles
                      .filter((vf) => vf.status === "completed")
                      .map((videoFile) => (
                        <Card key={videoFile.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium truncate">
                                  {removeFileExtension(videoFile.file.name)}.mp3
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                  Ready to download
                                </p>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownloadSingle(videoFile)}
                              >
                                <Download className="mr-2 h-4 w-4" />
                                Download
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
                <CardDescription>Conversion progress overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Total Files
                  </span>
                  <span className="font-semibold">{stats.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Pending</span>
                  <span className="font-semibold">{stats.pending}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Converting
                  </span>
                  <span className="font-semibold">{stats.converting}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-green-600 dark:text-green-400">
                    Completed
                  </span>
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    {stats.completed}
                  </span>
                </div>
                {stats.error > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-destructive">Errors</span>
                    <span className="font-semibold text-destructive">
                      {stats.error}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full"
                  onClick={handleConvert}
                  disabled={isConverting || stats.pending === 0}
                >
                  {isConverting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Converting...
                    </>
                  ) : (
                    `Convert ${stats.pending} file${
                      stats.pending !== 1 ? "s" : ""
                    }`
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleDownloadAll}
                  disabled={stats.completed === 0}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download {stats.completed > 1 ? "All" : ""}
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="text-base">Privacy First</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                All video processing happens locally in your browser using
                WebAssembly. Your files never leave your device.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
