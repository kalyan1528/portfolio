import mongoose from "mongoose";

export async function connectDb() {
  if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI not set — skipping DB connection (development).");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed — continuing without DB.", err.message || err);
  }
}
