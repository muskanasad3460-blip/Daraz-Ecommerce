import mongoose, { Schema, Document, Model } from "mongoose";

// ✅ Interface (TypeScript type)
export interface IOTP extends Document {
  email: string;
  otp: string;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ✅ Schema
const otpSchema: Schema<IOTP> = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true, // ✅ fixed
      default: () => new Date(Date.now() + 10 * 60 * 1000), // 10 min
    },
  },
  { timestamps: true }
);

// ✅ TTL Index (auto delete after expiry)
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// ✅ Fix model reuse (important for Next.js)
const OTPModel: Model<IOTP> =
  mongoose.models.OTP || mongoose.model<IOTP>("OTP", otpSchema);

export default OTPModel;
