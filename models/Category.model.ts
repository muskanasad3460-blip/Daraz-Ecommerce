import mongoose, { Schema, Document, Model } from "mongoose";

// ✅ Interface (TypeScript type)
export interface ICategory extends Document {
  name: string;
  slug: string;
  deletedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ✅ Schema
const CategorySchema: Schema<ICategory> = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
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

// ✅ Fix model reuse (important for Next.js)
const CategoryModel: Model<ICategory> =
  mongoose.models.Category ||
  mongoose.model<ICategory>("Category", CategorySchema);

export default CategoryModel;
