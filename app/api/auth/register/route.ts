import { connectDB } from "@/lib/databaseConnection";
import { zSchema } from "@/lib/zodSchema";
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import UserModel from "@/models/User.model";
import { sendMail } from "@/lib/sendMail";
import { emailVerificationLink } from "@/email/emailVerificationLink";
import { catchError } from "@/lib/helperFunction";
export async function POST(request: Request) {
  try {
    await connectDB();

    const validationSchema = zSchema.pick({
      name: true,
      email: true,
      password: true,
    });

    const payload = await request.json();

    const validationData = validationSchema.safeParse(payload);

    // ❌ validation error fix
    if (!validationData.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or missing input field",
          error: validationData.error,
        },
        { status: 400 }
      );
    }

    // ✅ correct destructuring
    const { name, email, password } = validationData.data;

    // ✅ check existing user
    const checkUser = await UserModel.exists({ email });

    if (checkUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User already registered",
        },
        { status: 409 }
      );
    }

    // ❌ wrong variable name fixed
    const newRegistration = new UserModel({
      name,
      email,
      password,
    });

    await newRegistration.save();

    // ✅ JWT secret
    const secret = new TextEncoder().encode(process.env.SECRET_KEY!);

    // ❌ setIssuedAt spelling fix
    const token = await new SignJWT({ userId: newRegistration._id })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(secret);
    await sendMail(
      "Email Verification request from Muskan Abid",
      email,
      emailVerificationLink(
        `${process.env.NEXT_PUBLIC_BASE_URL}/auth/verify-email/${token}`
      )
    );

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    return catchError(error);
  }
}
