import { connectDB } from "@/lib/db";
import { Video } from "@/models/video.model";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/option";
import { getServerSession } from "next-auth";

export async function GET(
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

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ videoId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized request" },
        { status: 401 },
      );
    }

    const userId = session.user._id;

    await connectDB();

    const { videoId } = await params;

    const video = await Video.findOneAndDelete({
      _id: videoId,
      owner: userId,
    });

    if (!video) {
      return NextResponse.json(
        { success: false, error: "Video not found!" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, message: "Video deleted successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error deleting video", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete video" },
      { status: 500 },
    );
  }
}
