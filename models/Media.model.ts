import mongoose, { Schema, Document, Model } from "mongoose";

// ✅ Interface (TypeScript type)
export interface IMedia extends Document {
  asset_id: string;
  public_id: string;
  path: string;
  thumbnail_url: string;
  secure_url: string;
  title?: string;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// ✅ Schema
const mediaSchema: Schema<IMedia> = new Schema(
  {
    asset_id: {
      type: String,
      required: true,
      trim: true,
    },
    public_id: {
      type: String,
      required: true,
      trim: true,
    },
    path: {
      type: String,
      required: true,
      trim: true,
    },
    thumbnail_url: {
      type: String,
      required: true,
      trim: true,
    },
    secure_url: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      trim: true,
    },
    deletedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  { timestamps: true }
);

// ✅ TTL Index (auto delete after expiry)

// ✅ Fix model reuse (important for Next.js)
const mediaModel: Model<IMedia> =
  mongoose.models.Media ||
  mongoose.model<IMedia>("Media", mediaSchema, "medias");

export default mediaModel;
