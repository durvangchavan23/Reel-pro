"use client";
import { IVideo } from "@/models/video.model";
import { Video } from "@imagekit/next";
import { useRouter } from "next/navigation";

function VideoCard({ video }: { video: IVideo }) {
  const router = useRouter();
  return (
    <div className="w-60 h-110 bg-gray-300 px-3 py-4 rounded-lg flex flex-col">
      <div className="h-4/5 py-2 bg-gray-100 rounded-lg">
        <Video
          className={"w-full h-full object-contain"}
          urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT}
          src={video.videoUrl}
          controls={video.controls || true}
          width={video.transformation?.width}
          height={video.transformation?.height}
        />
      </div>
      <div className="bg-white h-full flex-1 mt-2 flex items-center justify-center font-bold rounded-lg px-3 cursor-pointer" onClick={() => router.replace(`/video/${video._id}`)}>
        <h1 className="line-clamp-2 sm:text-lg">{video.title}</h1>
      </div>
    </div>
  );
}

export default VideoCard;
