"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const VideoUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  // max file size
  const MAX_FILE_SIZE = 70 * 1024 * 1024;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      //TODO: add notifications
      alert("File is too large");
      return;
    }
  };

  return <div>VideoUpload</div>;
};

export default VideoUpload;
