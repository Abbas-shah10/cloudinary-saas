import React, { useState, useEffect, useCallback } from "react";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import dayjs from "dayjs";
import realtiveTime from "dayjs/plugin/relativeTime";
import type { Contract, Models } from "@/prisma/contract";
import type { Scalars } from "@prisma/orm-postgres/family-contract/types";
import { filesize } from "filesize";
import Image from "next/image";
import { Clock, Download, FileDown, FileUp } from "lucide-react";

dayjs.extend(realtiveTime);

interface VideoCardProps {
  video: Scalars<Models.public_Video>;
  onDownload: (url: string, title: string) => void;
}

const VideoCard = ({ video, onDownload }: VideoCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
      crop: "limit",
      format: "auto",
      quality: "auto:eco",
    });
  }, []);

  const getPreviewVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_dur_1"],
    });
  }, []);

  const formatSize = useCallback((size: number) => {
    return filesize(size);
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  }, []);

  useEffect(() => {
    setPreviewError(false);
  }, [isHovered]);

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  const compressionPercentage = Math.round(
    ((Number(video.originalSize) - Number(video.compressedSize)) /
      Number(video.originalSize)) *
      100,
  );

  return (
    <div>
      <div
        className="card border border-zinc-700/70 bg-zinc-900 text-zinc-100 shadow-xl transition-all duration-300 hover:shadow-2xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <figure className="aspect-video relative">
          {isHovered ? (
            previewError ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <p className="text-red-500">Preview not available</p>
              </div>
            ) : (
              <video
                src={getPreviewVideoUrl(video.publicId)}
                autoPlay
                muted
                loop
                className="w-full h-full object-cover"
                onError={handlePreviewError}
              />
            )
          ) : (
            <Image
              src={getThumbnailUrl(video.publicId)}
              width={400}
              height={225}
              alt={video.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute bottom-2 right-2 flex items-center rounded-lg bg-zinc-900/90 px-2 py-1 text-sm text-zinc-100">
            <Clock size={16} className="mr-1" />
            {formatDuration(video.duration)}
          </div>
        </figure>
        <div className="card-body p-4">
          <h2 className="card-title text-lg font-bold">{video.title}</h2>
          <p className="mb-4 text-sm text-zinc-400">
            {video.description}
          </p>
          <p className="mb-4 text-sm text-zinc-400">
            Uploaded {dayjs(video.createdAt).fromNow()}
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center">
              <FileUp size={18} className="mr-2 text-primary" />
              <div>
                <div className="font-semibold">Original</div>
                <div>{formatSize(Number(video.originalSize))}</div>
              </div>
            </div>
            <div className="flex items-center">
              <FileDown size={18} className="mr-2 text-secondary" />
              <div>
                <div className="font-semibold">Compressed</div>
                <div>{formatSize(Number(video.compressedSize))}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div className="text-sm font-semibold">
              Compression:{" "}
              <span className="text-accent">{compressionPercentage}%</span>
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={() =>
                onDownload(getFullVideoUrl(video.publicId), video.title)
              }
            >
              <Download size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
