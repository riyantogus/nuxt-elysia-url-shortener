import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/db_url_shortener");
  } catch (error) {
    process.exit(1);
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
}
