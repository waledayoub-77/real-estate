import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getCurrentUser, hasPermission } from "@/lib/session";
import Blog from "@/models/Blog";

export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 });
    return NextResponse.json({ blogs });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to load blogs.", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!hasPermission(user, "create_blog")) {
      return NextResponse.json({ message: "Forbidden." }, { status: 403 });
    }

    const { title, content } = await request.json();
    if (!title || !content) {
      return NextResponse.json(
        { message: "Title and content are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const blog = await Blog.create({ title, content });
    return NextResponse.json({ message: "Blog created.", blog }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create blog.", error: error.message },
      { status: 500 }
    );
  }
}
