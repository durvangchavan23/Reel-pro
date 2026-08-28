"use client";
import React from "react";
import {
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
} from "@imagekit/next";
import { useState } from "react";

interface FileUploadProps {
  onSuccess: (res: any) => void;
  fileType: "image" | "video";
}

function FileUpload({ onSuccess, fileType }: FileUploadProps) {
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const authenticator = async () => {
    try {
      const response = await fetch("/api/auth/imagekit-auth");
      if (!response.ok) {
        const errorText = await response.text();
        setError(`Request failed with status ${response.status}: ${errorText}`);
        throw new Error(
          `Request failed with status ${response.status}: ${errorText}`,
        );
      }
      const data = await response.json();
      const { signature, expire, token, publicKey } = data;
      return { signature, expire, token, publicKey };
    } catch (error) {
      console.error("Authentication error:", error);
      setError("Imagekit Authentication request failed");
      throw new Error("Imagekit Authentication request failed");
    }
  };

  const validateFile = (file: File) => {
    if (fileType === "image") {
      if (!file.type.startsWith("image/")) {
        setError("File should be of type image.");
        return false;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError("File size must be less than 10 MB.");
        return false;
      }
      return true;
    }
    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        setError("File should be of type video.");
        return false;
      }
      if (file.size > 100 * 1024 * 1024) {
        setError("File size must be less than 100 MB.");
        return false;
      }
      return true;
    }

    return false;
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setProgress(0)
    const file = e.target?.files?.[0];

    if (!file || !validateFile(file)) return;

    setIsUploading(true);

    let authParams;
    try {
      authParams = await authenticator();
    } catch (authError) {
      console.error("Failed to authenticate for upload:", authError);
      setIsUploading(false);
      return;
    }
    const { signature, expire, token, publicKey } = authParams;
    try {
      const res = await upload({
        expire,
        token,
        signature,
        publicKey,
        file,
        fileName: file.name,
        onProgress: (event) => {
          setProgress((event.loaded / event.total) * 100);
        },
      });
      console.log("Upload response:", res);
      onSuccess(res);
    } catch (error) {
      // Handle specific error types provided by the ImageKit SDK.
      if (error instanceof ImageKitAbortError) {
        console.error("Upload aborted:", error.reason);
        setError(`Upload aborted: ${error.reason}`);
      } else if (error instanceof ImageKitInvalidRequestError) {
        console.error("Invalid request:", error.message);
        setError(`Invalid request: ${error.message}`);
      } else if (error instanceof ImageKitUploadNetworkError) {
        console.error("Network error:", error.message);
        setError(`Network error: ${error.message}`);
      } else if (error instanceof ImageKitServerError) {
        console.error("Server error:", error.message);
        setError(`Server error: ${error.message}`);
      } else {
        console.error("Upload error:", error);
        setError("Something went wrong while uploading the file.");
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <input type="file" className="border ml-2 px-2 py-1 rounded-lg" onChange={(e) => handleUpload(e)} />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <br />
      {isUploading && (
        <p>
          Upload progress: <progress value={progress} max={100} />{" "}
          {Math.round(progress)}%
        </p>
      )}
    </>
  );
}

export default FileUpload;
