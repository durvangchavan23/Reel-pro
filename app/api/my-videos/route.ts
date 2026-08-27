import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/option";
import { connectDB } from "@/lib/db";
import { Video } from "@/models/video.model";


export default async function GET(req: NextRequest) {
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

    const videos = await Video.find({ owner: userId });

    return NextResponse.json(
      { success: true, message: "Videos fetched successfully!", videos },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching my videos!", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch my videos" },
      { status: 500 },
    );
  }
}
