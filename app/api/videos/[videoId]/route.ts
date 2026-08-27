import { connectDB } from "@/lib/db";
import { Video } from "@/models/video.model";
import { NextRequest, NextResponse } from "next/server";

export default async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ videoId: string }> },
) {
  try {
    await connectDB();

    const { videoId } = await params;

    if (!videoId) {
      throw new Error("Video id is required!");
    }

    const video = await Video.findById(videoId).populate("owner", "username");

    if (!video) {
      return NextResponse.json(
        {
          success: false,
          error: "Video not found!",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, message: "Video fetched successfully!", video },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching video", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch video!" },
      { status: 500 },
    );
  }
}
