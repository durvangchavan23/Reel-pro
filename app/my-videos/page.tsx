"use client";

import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import VideoContainer from "../components/VideoContainer";
import axios from "axios";

function page() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios.get("/api/my-videos").then((res) => setVideos(res.data.videos));
  }, []);
  return (
    <div className="flex min-h-screen flex-col space-y-4">
      <Navbar />
      <VideoContainer videos={videos} />
    </div>
  );
}

export default page;
