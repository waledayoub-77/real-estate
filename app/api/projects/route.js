import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getCurrentUser, hasPermission } from "@/lib/session";
import Project from "@/models/Project";

export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find().sort({ createdAt: -1 });
    return NextResponse.json({ projects });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to load projects.", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    // Only users with project creation permission can add projects.
    if (!hasPermission(user, "create_project")) {
      return NextResponse.json({ message: "Forbidden." }, { status: 403 });
    }

    const { title, description, image, price } = await request.json();
    if (!title || !description || !price) {
      return NextResponse.json(
        { message: "Title, description and price are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const project = await Project.create({ title, description, image, price });
    return NextResponse.json({ message: "Project created.", project }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create project.", error: error.message },
      { status: 500 }
    );
  }
}
