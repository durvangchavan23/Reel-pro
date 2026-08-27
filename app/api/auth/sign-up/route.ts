import { connectDB } from "@/lib/db";
import { User } from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export default async function POST(req: NextRequest) {
  try {
    const { username, email, password } = await req.json();

    if ([username, email, password].some((field) => field?.trim() === "")) {
      throw new Error("Missing required field!");
    }

    await connectDB();

    const existingUser = await User.findOne({
      $or: [
        { username: username.trim().toLowerCase() },
        { email: email.trim() },
      ],
    });

    if (existingUser) {
      throw new Error("User already exist with same email or username!");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new User({
      username: username.trim().toLowerCase(),
      email: email.trim(),
      password: hashedPassword,
    });

    await newUser.save();

    return NextResponse.json(
      { success: true, message: "User registered successfully" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error registering user", error);
    return NextResponse.json(
      { success: false, error: "Failed to register user!" },
      { status: 500 },
    );
  }
}
