import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri?.trim()) {
    throw new Error("MONGODB_URI is required to start the API");
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`MongoDB connected to database "${mongoose.connection.name}"`);
}
