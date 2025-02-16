import mongoose, { Mongoose } from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL;

interface MongooseConnection {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

// Use a global variable to cache the connection in development mode
let cached: MongooseConnection = (global as any).mongoose || { conn: null, promise: null };

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export const connectToDatabase = async () => {
  // Return the cached connection if it exists
  if (cached.conn) {
    return cached.conn;
  }

  // Throw an error if the MONGODB_URL is missing
  if (!MONGODB_URL) {
    throw new Error("Missing MONGODB_URL");
  }

  // Create a new connection promise if one doesn't exist
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URL, {
        dbName: "interview_hub", // Specify the database name
        bufferCommands: false, // Disable buffering to improve performance
      })
      .then((mongoose) => {
        console.log("Connected to MongoDB");
        return mongoose;
      })
      .catch((err) => {
        console.error("Failed to connect to MongoDB:", err);
        throw err;
      });
  }

  // Await the connection promise and cache the connection
  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Reset the promise if the connection fails
    cached.promise = null;
    throw err;
  }

  return cached.conn;
};