// import { otpEmail } from "@/email/otpEmail";
// import { connectDB } from "@/lib/databaseConnection";
// import { catchError, generateOTP, response } from "@/lib/helperFunction";
// import { sendMail } from "@/lib/sendMail";
// import { zSchema } from "@/lib/zodSchema";
// import OTPModel from "@/models/Otp.model";
// import UserModel from "@/models/User.model";

// export async function POST(request: Request) {
//   try {
//     await connectDB();
//     const payload = await request.json();
//     const validationSchema = zSchema.pick({
//       email: true,
//     });

//     const validatedData = validationSchema.safeParse(payload);
//     if (!validatedData.success) {
//       return response(
//         false,
//         401,
//         "Invalid or missing input field.",
//         validatedData.error
//       );
//     }

//     const { email } = validatedData.data;
//     const getUser = await UserModel.findOne({ deletedAt: null, email }).lean();
//     if (!getUser) {
//       return response(false, 404, "User not found");
//     }
//     const otp = generateOTP();

//     // ✅ FIXED
//     const newOtpData = new OTPModel({
//       email: email,
//       otp: otp,
//     });

//     await newOtpData.save();

//     const otpSendStatus = await sendMail(
//       "Your login verification code",
//       email,
//       otpEmail(otp)
//     );

//     if (!otpSendStatus.success) {
//       return response(false, 400, "Failed to resend OTP.");
//     }

//     return response(true, 200, "Please verify your device");
//   } catch (error: any) {
//     catchError(error);
//   }
// }

import { otpEmail } from "@/email/otpEmail";
import { connectDB } from "@/lib/databaseConnection";
import { catchError, generateOTP, response } from "@/lib/helperFunction";
import { sendMail } from "@/lib/sendMail";
import { zSchema } from "@/lib/zodSchema";
import OTPModel from "@/models/Otp.model";
import UserModel from "@/models/User.model";

export async function POST(request: Request) {
  try {
    await connectDB();

    const payload = await request.json();

    const validationSchema = zSchema.pick({
      email: true,
    });

    const validatedData = validationSchema.safeParse(payload);

    if (!validatedData.success) {
      return response(false, 400, "Invalid input");
    }

    const { email } = validatedData.data;

    const user = await UserModel.findOne({
      email,
      deletedAt: null,
    });

    if (!user) {
      return response(false, 404, "User not found");
    }

    // ✅ delete old OTPs
    await OTPModel.deleteMany({ email });

    const otp = generateOTP();

    await OTPModel.create({
      email,
      otp,
    });

    console.log("OTP:", otp); // ✅ debug

    const mail = await sendMail(
      "Your login verification code",
      email,
      otpEmail(otp)
    );

    console.log("MAIL STATUS:", mail); // ✅ debug

    if (!mail.success) {
      return response(false, 500, "Failed to send OTP");
    }

    return response(true, 200, "OTP sent successfully");
  } catch (error: unknown) {
    return catchError(error);
  }
}
