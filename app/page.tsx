"use client";

import Image from "next/image";
import Navbar from "./components/Navbar";
import { Video } from "@imagekit/next";
import VideoCard from "./components/VideoCard";
import { useEffect, useState } from "react";
import axios from "axios";
import { IVideo } from "@/models/video.model";
import VideoContainer from "./components/VideoContainer";

export default function Home() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios.get("/api/videos").then((res) => setVideos(res.data.videos));
  }, []);
  return (
    <div className="flex flex-col min-h-screen items-center space-y-4">
      <Navbar />
      <VideoContainer videos={videos} />
    </div>
  );
}
