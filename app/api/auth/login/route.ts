// import { emailVerificationLink } from "@/email/emailVerificationLink";
// import { otpEmail } from "@/email/otpEmail";
// import { connectDB } from "@/lib/databaseConnection";
// import { generateOTP, response } from "@/lib/helperFunction";
// import { sendMail } from "@/lib/sendMail";
// import { zSchema } from "@/lib/zodSchema";
// import OTPModel from "@/models/Otp.model";
// import UserModel from "@/models/User.model";
// import { SignJWT } from "jose";
// import { z } from "zod";

// export async function POST(request: Request) {
//   try {
//     await connectDB();

//     const payload = await request.json();

//     const validationSchema = zSchema
//       .pick({
//         email: true,
//       })
//       .extend({
//         password: z.string(),
//       });

//     const validatedData = validationSchema.safeParse(payload);

//     if (!validatedData.success) {
//       return response(false, 401, "Invalid or missing input field");
//     }

//     const { email, password } = validatedData.data;

//     const getUser = await UserModel.findOne({ deletedAt: null, email }).select(
//       "+password"
//     );

//     if (!getUser) {
//       return response(false, 400, "Invalid login credentials.");
//     }
//     if (!getUser.isEmailVerified) {
//       const secret = new TextEncoder().encode(process.env.SECRET_KEY!);

//       const token = await new SignJWT({
//         userId: getUser._id.toString(),
//       })
//         .setProtectedHeader({ alg: "HS256" })
//         .setIssuedAt()
//         .setExpirationTime("1h")
//         .sign(secret);

//       await sendMail(
//         "Email Verification request",
//         email,
//         emailVerificationLink(
//           `${process.env.NEXT_PUBLIC_BASE_URL}/auth/verify-email/${token}`
//         )
//       );

//       return response(false, 401, "Your email is not verified");
//     }

//     // ✅ Verify password
//     const isPasswordValid = await getUser.comparePassword(password);

//     if (!isPasswordValid) {
//       return response(false, 400, "Invalid login credentials.");
//     }

//     await OTPModel.deleteMany({ email });
//     const otp = generateOTP();
//     const newOtpData = new OTPModel({
//       email,
//       otp,
//     });
//     await newOtpData.save();

//     const otpEmailStatus = await sendMail(
//       "Your login verification code.",
//       email,
//       otpEmail(otp)
//     );
//     if (!otpEmailStatus.success) {
//       return response(false, 400, "Failed to send otp");
//     }
//     return response(true, 200, "Please verify your device");

//     // ✅ Check email verification
//   } catch (error) {
//     console.error(error);
//     return response(false, 500, "Something went wrong");
//   }
// }

import { emailVerificationLink } from "@/email/emailVerificationLink";
import { otpEmail } from "@/email/otpEmail";
import { connectDB } from "@/lib/databaseConnection";
import { generateOTP, response } from "@/lib/helperFunction";
import { sendMail } from "@/lib/sendMail";
import { zSchema } from "@/lib/zodSchema";
import OTPModel from "@/models/Otp.model";
import UserModel from "@/models/User.model";
import { SignJWT } from "jose";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    await connectDB();

    const payload = await request.json();

    const validationSchema = zSchema.pick({ email: true }).extend({
      password: z.string().min(3, "Password is required"),
    });

    const validatedData = validationSchema.safeParse(payload);

    if (!validatedData.success) {
      return response(false, 400, "Invalid input");
    }

    const { email, password } = validatedData.data;

    const user = await UserModel.findOne({
      email,
      deletedAt: null,
    }).select("+password");

    if (!user) {
      return response(false, 401, "Invalid email or password");
    }

    // ✅ Email not verified (FIXED FLOW)
    if (!user.isEmailVerified) {
      const secret = new TextEncoder().encode(process.env.SECRET_KEY!);

      const token = await new SignJWT({
        userId: user._id.toString(),
      })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1h")
        .sign(secret);

      await sendMail(
        "Verify your email",
        email,
        emailVerificationLink(
          `${process.env.NEXT_PUBLIC_BASE_URL}/auth/verify-email/${token}`
        )
      );

      return response(
        true, // ✅ IMPORTANT CHANGE
        200,
        "Verification email sent. Please verify your email first."
      );
    }

    // ✅ Password check
    const isValid = await user.comparePassword(password);

    if (!isValid) {
      return response(false, 401, "Invalid email or password");
    }

    // ✅ OTP flow
    await OTPModel.deleteMany({ email });

    const otp = generateOTP();

    await OTPModel.create({ email, otp });

    const mail = await sendMail("Your OTP Code", email, otpEmail(otp));

    if (!mail.success) {
      return response(false, 500, "Failed to send OTP");
    }

    return response(true, 200, "OTP sent successfully");
  } catch (error) {
    console.error(error);
    return response(false, 500, "Something went wrong");
  }
}
