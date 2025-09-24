import mongoose from "mongoose";

const shortUrlSchema = new mongoose.Schema(
  {
    shortCode: { type: String, required: true, unique: true },
    originalUrl: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export type ShortUrl = mongoose.InferSchemaType<typeof shortUrlSchema>;
export const ShortUrl = mongoose.model("ShortUrl", shortUrlSchema);
