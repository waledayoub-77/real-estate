import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/session";
import User from "@/models/User";

function isAdmin(user) {
  return user && user.role === "admin";
}

function normalizePermissions(role, permissions = []) {
  if (role === "admin") {
    return permissions.length > 0 ? permissions : ["*"];
  }

  // Never allow wildcard permissions on normal users.
  return permissions.filter((permission) => permission !== "*");
}

export async function GET() {
  const user = await getCurrentUser();

  if (!isAdmin(user)) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  await connectDB();

  // Hide password when returning users list.
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  return NextResponse.json({ users });
}

export async function POST(request) {
  const user = await getCurrentUser();

  if (!isAdmin(user)) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const { name, email, password, role = "user", permissions = [] } = await request.json();

  if (!name || !email || !password) {
    return NextResponse.json(
      { message: "Name, email and password are required." },
      { status: 400 }
    );
  }

  await connectDB();

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    return NextResponse.json({ message: "Email already exists." }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
    permissions: normalizePermissions(role, permissions),
  });

  return NextResponse.json(
    {
      message: "User created.",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        permissions: newUser.permissions,
      },
    },
    { status: 201 }
  );
}

export async function PUT(request) {
  const user = await getCurrentUser();

  if (!isAdmin(user)) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const { userId, role, permissions } = await request.json();

  if (!userId) {
    return NextResponse.json({ message: "userId is required." }, { status: 400 });
  }

  await connectDB();

  const userBeforeUpdate = await User.findById(userId);

  if (!userBeforeUpdate) {
    return NextResponse.json({ message: "User not found." }, { status: 404 });
  }

  const nextRole = role || userBeforeUpdate.role;
  const nextPermissions =
    permissions !== undefined
      ? normalizePermissions(nextRole, permissions)
      : normalizePermissions(nextRole, userBeforeUpdate.permissions || []);

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    {
      role: nextRole,
      permissions: nextPermissions,
    },
    { new: true }
  ).select("-password");

  return NextResponse.json({ message: "User updated.", user: updatedUser });
}

export async function DELETE(request) {
  const user = await getCurrentUser();

  if (!isAdmin(user)) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const { userId } = await request.json();

  if (!userId) {
    return NextResponse.json({ message: "userId is required." }, { status: 400 });
  }

  // Prevent admin from deleting own account by accident.
  if (String(user.userId) === String(userId)) {
    return NextResponse.json({ message: "You cannot delete your own account." }, { status: 400 });
  }

  await connectDB();

  const deletedUser = await User.findByIdAndDelete(userId);

  if (!deletedUser) {
    return NextResponse.json({ message: "User not found." }, { status: 404 });
  }

  return NextResponse.json({ message: "User deleted." });
}
