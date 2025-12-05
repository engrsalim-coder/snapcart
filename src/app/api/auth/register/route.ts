// export async function name (param:type) { // }
// export const runtime = "nodejs";
import connectDb from "@/lib/db";
import User from "@/models/user.models";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const { name, email, password } = await req.json();

    // Validate required fields first
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // to check the input fields
    // console.log(name, email, password)
    // Check if user already exists
    const existUser = await User.findOne({ email });

    if (existUser) {
      return NextResponse.json(
        { message: "Email already exist" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ message: "Invalid email" }, { status: 400 });
    }

    // Validate password length
    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const cleanName = name.trim();

    // Create user
    const user = await User.create({
      name:cleanName,
      email,
      password: hashedPassword,
    });

    // Send safe fields only
    return NextResponse.json(
      { id: user._id, name: user.name, email: user.email },
      // { user },
      // for security reasons
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: `Register Error ${error}` },
      { status: 500 }
    );
  }
}

// connect db
// route.ts api
// name, mail, password from fronted
// email check
// password 6 character
// hash the password
// user create
