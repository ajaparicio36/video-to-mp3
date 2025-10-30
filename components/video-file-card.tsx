"use client";

import { FileVideo, Music, CheckCircle2, AlertCircle, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatFileSize } from "@/lib/file-utils";
import type { VideoFile } from "@/lib/file-utils";

interface VideoFileCardProps {
  videoFile: VideoFile;
  onRemove: (id: string) => void;
}

export function VideoFileCard({ videoFile, onRemove }: VideoFileCardProps) {
  const getStatusBadge = () => {
    switch (videoFile.status) {
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
      case "converting":
        return <Badge variant="default">Converting...</Badge>;
      case "completed":
        return (
          <Badge variant="default" className="bg-green-500 hover:bg-green-600">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Completed
          </Badge>
        );
      case "error":
        return (
          <Badge variant="destructive">
            <AlertCircle className="mr-1 h-3 w-3" />
            Error
          </Badge>
        );
    }
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-primary/10 p-3">
            {videoFile.status === "completed" ? (
              <Music className="h-6 w-6 text-green-500" />
            ) : (
              <FileVideo className="h-6 w-6 text-primary" />
            )}
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{videoFile.file.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(videoFile.file.size)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {getStatusBadge()}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onRemove(videoFile.id)}
                  disabled={videoFile.status === "converting"}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {videoFile.status === "converting" && (
              <div className="space-y-1">
                <Progress value={videoFile.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {videoFile.progress}% converted
                </p>
              </div>
            )}

            {videoFile.status === "error" && videoFile.error && (
              <p className="text-sm text-destructive">{videoFile.error}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
