import { z } from "zod";

export const zSchema = z.object({
  name: z.string().min(2, "Name is required").max(50, "Name is too long"),
  email: z.string().email("Invalid email format"),
  username: z.string().min(3),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Must include at least 1 uppercase letter")
    .regex(/[a-z]/, "Must include at least 1 lowercase letter")
    .regex(/[0-9]/, "Must include at least 1 number"),

  otp: z
    .string()
    .length(6, "OTP must be exactly 6 digits")
    .regex(/^\d+$/, "OTP must contain only numbers"),
});
