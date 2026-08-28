import { connectDB } from "@/lib/db";
import { IVideo, Video } from "@/models/video.model";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/option";
import mongoose from "mongoose";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const videos = await Video.find({}).populate("owner", "username");

    return NextResponse.json(
      { success: true, message: "Videos fetched successfully!", videos },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching videos", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch videos" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized request!" },
        { status: 401 },
      );
    }

    const { title, description, videoUrl, thumbnailUrl } = await req.json();

    if (
      !title?.trim() ||
      !description?.trim() ||
      !videoUrl?.trim() ||
      !thumbnailUrl?.trim()
    ) {
      throw new Error("Missing required fields!");
    }

    await connectDB();
    
    const userId = new mongoose.Types.ObjectId(session.user._id);

    const newVideo = new Video<IVideo>({
      title: title.trim(),
      description: description.trim(),
      owner: userId,
      isPrivate: false,
      videoUrl,
      thumbnailUrl,
      controls: true,
      transformation: {
        height: 1920,
        width: 1080,
        quality: 100,
      },
    });

    await newVideo.save();

    return NextResponse.json(
      { success: true, message: "Video uploaded successfully", newVideo },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error uploading video", error);
    return NextResponse.json(
      { success: false, error: "Failed to upload video" },
      { status: 500 },
    );
  }
}
