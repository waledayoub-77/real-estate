import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/session";
import Interest from "@/models/Interest";

export async function GET() {
  const user = await getCurrentUser();

  // Only admin can view project interest records.
  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  await connectDB();
  const interests = await Interest.find().sort({ createdAt: -1 });
  return NextResponse.json({ interests });
}

export async function POST(request) {
  const { name, phone, projectId } = await request.json();

  if (!name || !phone || !projectId) {
    return NextResponse.json(
      { message: "Name, phone and projectId are required." },
      { status: 400 }
    );
  }

  await connectDB();
  const interest = await Interest.create({ name, phone, projectId });
  return NextResponse.json({ message: "Interest saved.", interest }, { status: 201 });
}
