"use client";
import React, { useState } from "react";
import FileUpload from "./FileUpload";
import axios from "axios";
import { useRouter } from "next/navigation";

function UploadForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const response = await axios.post("/api/videos", {
      title: title.trim(),
      description: description.trim(),
      videoUrl,
      thumbnailUrl,
    });

    if (!response.data.success) {
      setError(response.data.error);
      return;
    }

    const dbPost = response.data.newVideo;

    router.replace(`/video/${dbPost._id}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 px-4 sm:px-7 bg-slate-100 py-4 rounded-lg border-2 border-slate-300"
    >
      <div className="text-center">
        <h1 className="text-2xl font-bold">Video Upload</h1>

        <p className="font-medium text-gray-600">
          Upload your video to show your creativity.
        </p>
      </div>

      {error && (
        <p className="text-red-600 text-sm mt-2 mb-3 text-center">{error}</p>
      )}

      <div className="space-y-2">
        <label htmlFor="title" className="font-medium">
          Title:
        </label>

        <input
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-lg border border-gray-400 bg-slate-100 px-3 py-2 outline-none focus:border-blue-500 focus:bg-white"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="font-medium">
          Description:
        </label>

        <textarea
          name="description"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full max-h-20 resize-y rounded-lg border border-gray-400 bg-slate-100 focus:bg-white px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:block">
          <label>Thumbnail :</label>
          <FileUpload
            fileType="image"
            onSuccess={(res) => setThumbnailUrl(res.url)}
          />
        </div>
        <div className="flex flex-col sm:block">
          <label>Video :</label>
          <FileUpload
            fileType="video"
            onSuccess={(res) => setVideoUrl(res.url)}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-500 py-2 font-bold text-white transition hover:bg-blue-600 cursor-pointer"
      >
        Submit
      </button>
    </form>
  );
}

export default UploadForm;
