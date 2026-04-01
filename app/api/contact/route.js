import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/session";
import Contact from "@/models/Contact";

export async function GET() {
  const user = await getCurrentUser();

  // Only admin can view all contact messages.
  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  await connectDB();
  const contacts = await Contact.find().sort({ createdAt: -1 });
  return NextResponse.json({ contacts });
}

export async function POST(request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { message: "Name, email and message are required." },
      { status: 400 }
    );
  }

  await connectDB();
  const contact = await Contact.create({ name, email, message });
  return NextResponse.json({ message: "Message sent.", contact }, { status: 201 });
}
