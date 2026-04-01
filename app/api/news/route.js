import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getCurrentUser, hasPermission } from "@/lib/session";
import News from "@/models/News";

export async function GET() {
  try {
    await connectDB();
    const news = await News.find().sort({ createdAt: -1 });
    return NextResponse.json({ news });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to load news.", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    // Reuse blog permission to keep permission list short for beginners.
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
    const item = await News.create({ title, content });
    return NextResponse.json({ message: "News created.", news: item }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create news.", error: error.message },
      { status: 500 }
    );
  }
}
