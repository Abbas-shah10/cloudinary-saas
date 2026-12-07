"use client";
import React, { useState, useRef, useEffect } from "react";
import { CldImage } from "next-cloudinary";

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Twitter Post (16:9)": { width: 1200, height: 750, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover (205:78)": {
    width: 820,
    height: 312,
    aspectRatio: "205:78",
  },
};

type SocialFormat = keyof typeof socialFormats;

const SocialShare = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>(
    "Instagram Square (1:1)",
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setIsTransforming(true);
  }, [uploadedImage, selectedFormat]);

  const handleDownload = () => {
    if (!imageRef.current) return;

    fetch(imageRef.current.src)
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${selectedFormat.replace(/\s+/g, "_").toLowerCase()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      });
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/image-upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to upload image");
      const data = await response.json();
      setIsTransforming(true);
      setUploadedImage(data.publicId);
    } catch (error) {
      console.log(error);
      alert("Failed to upload image");
    } finally {
      setIsUploading(false);
    }
  };
  return (
    <div>
      <div className="container mx-auto p-4 max-w-4xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Social Media Image Resizer</h1>
          <p className="mt-2 text-gray-600">
            Upload an image, choose a format, and download a social-ready
            version.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <section className="space-y-6">
            <div>
              <label htmlFor="image-upload" className="mb-2 block font-medium">
                Upload an image
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={isUploading}
                className="block w-full rounded-lg border border-gray-300 p-3"
              />
              {isUploading && (
                <p className="mt-2 text-sm text-gray-600">Uploading image…</p>
              )}
            </div>

            <div>
              <label htmlFor="social-format" className="mb-2 block font-medium">
                Output format
              </label>
              <select
                id="social-format"
                value={selectedFormat}
                onChange={(event) => {
                  setIsTransforming(true);
                  setSelectedFormat(event.target.value as SocialFormat);
                }}
                className="w-full rounded-lg border border-gray-300  p-3"
              >
                {Object.entries(socialFormats).map(([format, dimensions]) => (
                  <option className="bg-black" key={format} value={format}>
                    {format} — {dimensions.width} × {dimensions.height}
                  </option>
                ))}
              </select>
            </div>

            {uploadedImage && (
              <button
                type="button"
                onClick={handleDownload}
                disabled={isTransforming}
                className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isTransforming ? "Preparing image…" : "Download image"}
              </button>
            )}
          </section>

          <section
            aria-label="Image preview"
            className="flex min-h-64 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4"
          >
            {uploadedImage ? (
              <div className="w-full text-center">
                <div
                  className="relative mx-auto flex w-full max-w-[32rem] items-center justify-center overflow-hidden rounded-lg"
                  style={{
                    aspectRatio: socialFormats[selectedFormat].aspectRatio,
                  }}
                >
                  <CldImage
                    key={`${uploadedImage}-${selectedFormat}`}
                    src={uploadedImage}
                    width={socialFormats[selectedFormat].width}
                    height={socialFormats[selectedFormat].height}
                    sizes="(max-width: 768px) 100vw, 448px"
                    crop="fill"
                    gravity="auto"
                    alt={`Preview for ${selectedFormat}`}
                    onLoad={() => setIsTransforming(false)}
                    onError={() => setIsTransforming(false)}
                    className="block h-full w-full object-contain"
                    ref={imageRef}
                  />
                </div>
              </div>
            ) : (
              <p className="text-center text-gray-500">
                Your transformed image will appear here.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default SocialShare;
