"use client";
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import VideoCard from "@/components/ui/VideoCard";
import { Video } from "@/types";

const Home = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchVideos = useCallback(async () => {
    try {
      const response = await axios.get("/api/videos");
      if (Array.isArray(response.data)) {
        setVideos(response.data);
      } else {
        throw new Error(
          "Unexpected response format: " + JSON.stringify(response.data),
        );
      }
    } catch (error: any) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleDownload = useCallback(async (url: string, title: string) => {
    try {
      if (!url) {
        throw new Error("Video URL is missing.");
      }

      // publicId is used by Cloudinary, but download must use an absolute URL.
      const normalizedUrl = /^https?:\/\//i.test(url)
        ? url
        : `https://res.cloudinary.com/${url}`;

      const response = await fetch(normalizedUrl, { mode: "cors" });

      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "File not ready or not found on the server yet."
            : `Failed to fetch file: ${response.statusText}`,
        );
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const safeTitle = title?.trim() || "video";
      const filename = /\.[a-z0-9]+$/i.test(safeTitle)
        ? safeTitle
        : `${safeTitle}.mp4`;

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Revoking immediately can cancel downloads in some browsers.
      window.setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
      console.error("Download execution interrupted:", error);
      alert(
        "Could not download file. It may still be generating or blocked by security policies.",
      );
    }
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Videos</h1>
      {videos.length === 0 ? (
        <div>No videos available.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onDownload={() => handleDownload(video.publicId, video.title)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
