import { IVideo } from "@/models/video.model";
import VideoCard from "./VideoCard";

function VideoContainer({ videos }: { videos: Array<IVideo> }) {
  return (
    <div className="flex flex-wrap max-w-7xl justify-center mt-10 mb-10 py-4">
      {videos?.map((video: IVideo) => (
        <VideoCard key={video._id?.toString()} video={video} />
      ))}
    </div>
  );
}

export default VideoContainer;
