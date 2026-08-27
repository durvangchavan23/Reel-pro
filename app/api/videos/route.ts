import { connectDB } from "@/lib/db";
import { Video } from "@/models/video.model";
import { NextRequest, NextResponse } from "next/server";

export default async function GET(req: NextRequest) {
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
