import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/option";
import { connectDB } from "@/lib/db";
import { Video } from "@/models/video.model";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized request!" },
        { status: 401 },
      );
    }

    await connectDB();

    const { _id, title, description } = await req.json();
    const userId = session.user._id;

    if (!_id) {
      return NextResponse.json(
        {
          success: false,
          error: "Video id required!",
        },
        { status: 400 },
      );
    }

    if (!title?.trim() || !description?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Title and description are required!",
        },
        { status: 400 },
      );
    }

    const updatedVideo = await Video.findOne({
      _id: _id,
      owner: userId,
    });

    if (!updatedVideo) {
      return NextResponse.json(
        { success: false, error: "Video not found!" },
        { status: 404 },
      );
    }

    updatedVideo.title = title.trim();

    updatedVideo.description = description.trim();

    await updatedVideo.save();

    return NextResponse.json(
      { success: true, message: "Video updated successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error updating video", error);
    return NextResponse.json(
      { success: false, error: "Failed to update video" },
      { status: 500 },
    );
  }
}
