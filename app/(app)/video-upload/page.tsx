"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const VideoUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  // max file size
  const MAX_FILE_SIZE = 70 * 1024 * 1024;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      //TODO: add notifications
      alert("File is too large");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("originalSize", file.size.toString());

    try {
      const response = await axios.post("/api/video-upload", formData);

      if (response.status === 200) {
        router.push(`/video/${response.data.videoId}`);
      }
    } catch (error) {
      console.error("Error uploading video:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/30 via-slate-950 to-slate-950" />
      <div className="pointer-events-none absolute -left-32 top-48 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <section className="relative mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.12)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            VIDEO STUDIO
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Upload a video
          </h1>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Add a video to your library and share it with the world.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8"
        >
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />

          <label
            htmlFor="video-file"
            className="group flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/50 px-5 py-8 text-center transition hover:border-violet-400/70 hover:bg-violet-500/[0.04]"
          >
            <input
              id="video-file"
              type="file"
              accept="video/*"
              className="sr-only"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition group-hover:scale-105 group-hover:bg-violet-500/15">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path
                  d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-sm font-medium text-slate-100">
              {file ? file.name : "Choose a video to upload"}
            </span>
            <span className="mt-2 text-xs text-slate-500">
              {file
                ? `${(file.size / (1024 * 1024)).toFixed(1)} MB · Click to change file`
                : "MP4, MOV, or another video format · Maximum 70 MB"}
            </span>
          </label>

          <div className="mt-6 grid gap-5">
            <div>
              <label
                htmlFor="video-title"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Title
              </label>
              <input
                id="video-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Give your video a title"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
              />
            </div>
            <div>
              <label
                htmlFor="video-description"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Description{" "}
                <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <textarea
                id="video-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What is this video about?"
                rows={4}
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!file || isUploading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isUploading && (
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeOpacity="0.25"
                  strokeWidth="3"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            )}
            {isUploading ? "Uploading video..." : "Upload video"}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Your video will be processed after upload.
          </p>
        </form>
      </section>
    </main>
  );
};

export default VideoUpload;
