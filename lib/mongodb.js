import mongoose from "mongoose";

// Keep one cached connection in development to avoid opening many connections.
const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_URI_LOCAL = process.env.MONGODB_URI_LOCAL;
const USE_LOCAL_DB = process.env.USE_LOCAL_DB === "true";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (!MONGODB_URI && !MONGODB_URI_LOCAL) {
    throw new Error("Please add MONGODB_URI or MONGODB_URI_LOCAL in your environment variables.");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const primaryUri = USE_LOCAL_DB ? MONGODB_URI_LOCAL : MONGODB_URI;

    cached.promise = mongoose.connect(primaryUri, {
      dbName: "real_estate_db",
      serverSelectionTimeoutMS: 8000,
    });

    cached.promise = cached.promise.catch(async (error) => {
      // Optional fallback: if Atlas fails and local URI exists, try local MongoDB.
      if (!USE_LOCAL_DB && MONGODB_URI_LOCAL) {
        try {
          return await mongoose.connect(MONGODB_URI_LOCAL, {
            dbName: "real_estate_db",
            serverSelectionTimeoutMS: 8000,
          });
        } catch {
          // Keep original Atlas error for clearer troubleshooting.
        }
      }

      // Reset failed promise so future requests can retry connection.
      cached.promise = null;
      throw error;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}