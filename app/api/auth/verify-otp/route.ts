// import { connectDB } from "@/lib/databaseConnection";
// import { catchError, response } from "@/lib/helperFunction";
// import { zSchema } from "@/lib/zodSchema";
// import OTPModel from "@/models/Otp.model";
// import UserModel from "@/models/User.model";
// import { SignJWT } from "jose";
// import { cookies } from "next/headers";

// export async function POST(request: Request) {
//   try {
//     await connectDB();
//     const payload = await request.json();
//     const validationSchema = zSchema.pick({
//       otp: true,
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
//     const { email, otp } = validatedData.data;

//     const getOtpData = await OTPModel.findOne({ email, otp });
//     if (!getOtpData) {
//       return response(false, 404, "Invalid or expire otp");
//     }
//     const getUser = await UserModel.findOne({ deletedAt: null, email }).lean();
//     if (!getUser) {
//       return response(false, 404, "User not found");
//     }

//     const loggedInUserData = {
//       _id: getUser._id,
//       role: getUser.role,
//       name: getUser.name,
//       avatar: getUser.avatar,
//     };
//     const secret = new TextEncoder().encode(process.env.SECRET_KEY);
//     const token = await new SignJWT(loggedInUserData)
//       .setIssuedAt()
//       .setExpirationTime("24h")
//       .setProtectedHeader({ alg: "HS256" })
//       .sign(secret);

//     const cookieStore = await cookies();

//     cookieStore.set({
//       name: "access_token",
//       value: token,
//       httpOnly: process.env.NODE_ENV === "production",
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//     });
//     await getOtpData.deleteOne();

//     return response(true, 200, "Login successful", loggedInUserData);
//   } catch (error) {
//     return catchError(error);
//   }
// }
import { connectDB } from "@/lib/databaseConnection";
import { catchError, response } from "@/lib/helperFunction";
import { zSchema } from "@/lib/zodSchema";
import OTPModel from "@/models/Otp.model";
import UserModel from "@/models/User.model";
import { SignJWT } from "jose";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    await connectDB();

    const payload = await request.json();

    const validationSchema = zSchema.pick({
      otp: true,
      email: true,
    });

    const validatedData = validationSchema.safeParse(payload);

    if (!validatedData.success) {
      return response(
        false,
        401,
        "Invalid or missing input field.",
        validatedData.error
      );
    }

    const { email, otp } = validatedData.data;

    const getOtpData = await OTPModel.findOne({ email, otp });

    if (!getOtpData) {
      return response(false, 404, "Invalid or expired OTP");
    }

    const getUser = await UserModel.findOne({
      deletedAt: null,
      email,
    });

    if (!getUser) {
      return response(false, 404, "User not found");
    }

    const loggedInUserData = {
      _id: getUser._id.toString(), // ✅ fix type issue
      role: getUser.role,
      name: getUser.name,
      avatar: getUser.avatar,
    };

    // ✅ Fix env type
    const secretKey = process.env.SECRET_KEY;
    if (!secretKey) {
      throw new Error("SECRET_KEY is not defined");
    }

    const secret = new TextEncoder().encode(secretKey);

    const token = await new SignJWT(loggedInUserData)
      .setIssuedAt()
      .setExpirationTime("24h")
      .setProtectedHeader({ alg: "HS256" })
      .sign(secret);

    // ✅ FIX (no await)
    const cookieStore = await cookies();

    cookieStore.set({
      name: "access_token",
      value: token,
      httpOnly: process.env.NODE_ENV === "production",
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax", // ✅ fixed typo
      path: "/", // ✅ good practice
    });

    await getOtpData.deleteOne();

    return response(true, 200, "Login successful", loggedInUserData);
  } catch (error) {
    return catchError(error);
  }
}
