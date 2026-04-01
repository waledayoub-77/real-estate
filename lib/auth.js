import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "simple_dev_secret_change_me";

// Create a token that stores the minimum user info needed for auth checks.
export function createToken(user) {
  return jwt.sign(
    {
      userId: user._id,
      role: user.role,
      permissions: user.permissions,
      name: user.name,
      email: user.email,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// Read token safely. Return null if token is invalid/expired.
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}