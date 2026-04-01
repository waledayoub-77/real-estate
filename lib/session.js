import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

// Read current user from the cookie inside server components/routes.
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

export function hasPermission(user, permission) {
  if (!user) return false;
  if (user.role === "admin") return true;

  // Safety rule: wildcard permission is only meaningful for admins.
  if (user.role !== "admin" && user.permissions?.includes("*")) return false;

  return user.permissions?.includes(permission);
}