"use client";

import Navbar from "@/app/components/Navbar";
import { IVideo } from "@/models/video.model";
import { Video } from "@imagekit/next";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

function page() {
  const { id } = useParams<{ id: string }>();
  const [video, setVideo] = useState<null | IVideo>();
  const [titleReadMore, setTitleReadMore] = useState(false);
  const [descriptionReadMore, setDescriptionReadMore] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      const response = await axios.get(`/api/videos/${id}`);

      if (!response.data.success) {
        console.log(response.data.error);
        return;
      }

      setVideo(response.data.video);
      // console.log(response.data.video);
      console.log(response.data.message);
      // console.log(video);
      return;
    };

    fetchPost();
  }, []);
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <div className="w-full h-full flex justify-center items-center py-4 sm:py-10">
        <div className="w-60 h-auto sm:w-120 sm:h-110 rounded-lg overflow-hidden bg-gray-200 flex flex-col max-sm:items-center sm:flex-row px-3 py-5 sm:space-x-2 space-y-3">
          <div className="w-full sm:w-3/5 h-full bg-white border-2 border-gray-300 rounded-lg">
            {video && (
              <Video
                className={"max-h-full max-w-full object-contain rounded-lg"}
                urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT}
                src={video.videoUrl}
                controls={video.controls}
                width={video.transformation?.width}
                height={video.transformation?.height}
              />
            )}
          </div>
          <div className="sm:w-2/5 flex flex-col space-y-2 ">
            <div
              className={`bg-white sm:h-2/5 rounded-lg px-3 py-3 font-bold  ${titleReadMore ? "max-h-100 border-2 border-gray-400 overflow-y-auto" : "h-40 overflow-y-auto"} `}
              onClick={() => setTitleReadMore((prev) => !prev)}
            >
              <h1>title :</h1>
              <p className="" onClick={() => console.log("clicked")}>
                {video?.title}
              </p>
            </div>
            <div
              className={`bg-white  rounded-lg px-3 py-3 font-bold  ${descriptionReadMore ? "max-h-100 border-2 border-gray-400 overflow-y-auto" : "h-40 overflow-y-auto"} sm:h-3/5`}
              onClick={() => setDescriptionReadMore((prev) => !prev)}
            >
              <h1>Description :</h1>
              <p>{video?.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
