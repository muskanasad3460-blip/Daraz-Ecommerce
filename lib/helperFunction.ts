// // import { jwtVerify } from "jose";
// // import { cookies } from "next/headers";
// // import { NextResponse } from "next/server";

// // type ResponseType = {
// //   success: boolean;
// //   statusCode: number;
// //   message: string;
// //   data?: any;
// // };

// // export const response = (
// //   success: boolean,
// //   statusCode: number,
// //   message: string,
// //   data: any = {}
// // ) => {
// //   return NextResponse.json(
// //     {
// //       success,
// //       statusCode,
// //       message,
// //       data,
// //     },
// //     { status: statusCode }
// //   );
// // };

// // // export const catchError = (error: any, customMessage?: string) => {
// // //   // ✅ Mongo duplicate key error
// // //   if (error?.code === 11000) {
// // //     const keys = Object.keys(error.keyPattern || {}).join(", ");
// // //     error.message = `Duplicate field: ${keys}. These values must be unique`;
// // //   }

// // //   let errorObj: { message: string; error?: any };

// // //   if (process.env.NODE_ENV === "development") {
// // //     errorObj = {
// // //       message: error.message || "Something went wrong",
// // //       error,
// // //     };
// // //   } else {
// // //     errorObj = {
// // //       message: customMessage || "Internal server error",
// // //     };
// // //   }

// // //   // ❌ error.code may be undefined → fallback to 500
// // //   const statusCode = error?.statusCode || error?.code || 500;

// // //   return response(false, statusCode, errorObj.message, errorObj);
// // // };

// // export const catchError = (error: any, customMessage?: string) => {
// //   if (error?.code === 11000) {
// //     const keys = Object.keys(error.keyPattern || {}).join(", ");
// //     error.message = `Duplicate field: ${keys}`;
// //   }

// //   let errorObj: { message: string; error?: any };

// //   if (process.env.NODE_ENV === "development") {
// //     errorObj = {
// //       message: error.message || "Something went wrong",
// //       error,
// //     };
// //   } else {
// //     errorObj = {
// //       message: customMessage || "Internal server error",
// //     };
// //   }
// //   return NextResponse.json({
// //     success: false,
// //     statusCode: error.code,
// //     ...errorObj,
// //   });

// //   // return response(false, statusCode, errorObj.message, errorObj);
// // };

// // export const generateOTP = () => {
// //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //   return otp;
// // };

// // export const isAuthenticated = async (role) => {
// //   try {
// //     const cookieStore = await cookies();
// //     if (!cookieStore.has("access_token")) {
// //       return {
// //         isAuth: false,
// //       };
// //     }
// //     const access_token = cookieStore.get("access_token");
// //     const { payload } = await jwtVerify(
// //       access_token.value,
// //       new TextEncoder().encode(process.env.SECRET_KEY)
// //     );
// //     if (payload.role !== role) {
// //       return {
// //         isAuth: false,
// //       };
// //     }
// //     return {
// //       isAuth: true,
// //       userId: payload._id,
// //     };
// //   } catch (error) {
// //     return {
// //       isAuth: false,
// //       error,
// //     };
// //   }
// // };
// import { jwtVerify } from "jose";
// import { cookies } from "next/headers";
// import { NextResponse } from "next/server";

// /* =========================
//    RESPONSE HELPER
// ========================= */
// type ResponseType = {
//   success: boolean;
//   statusCode: number;
//   message: string;
//   data?: unknown;
// };

// export const response = (
//   success: boolean,
//   statusCode: number,
//   message: string,
//   data: unknown = {}
// ) => {
//   return NextResponse.json(
//     { success, statusCode, message, data },
//     { status: statusCode }
//   );
// };

// /* =========================
//    ERROR HANDLER
// ========================= */
// export const catchError = (error: unknown, customMessage?: string) => {
//   let message = "Internal server error";
//   let statusCode = 500;

//   if (typeof error === "object" && error !== null) {
//     const err = error as any;

//     // Mongo duplicate key
//     if (err.code === 11000) {
//       const keys = Object.keys(err.keyPattern || {}).join(", ");
//       message = `Duplicate field: ${keys}`;
//       statusCode = 400;
//     } else {
//       message = err.message || message;
//       statusCode = err.statusCode || err.code || 500;
//     }
//   }

//   const errorObj =
//     process.env.NODE_ENV === "development"
//       ? { message, error }
//       : { message: customMessage || message };

//   return NextResponse.json(
//     {
//       success: false,
//       statusCode,
//       ...errorObj,
//     },
//     { status: statusCode }
//   );
// };

// /* =========================
//    OTP GENERATOR
// ========================= */
// export const generateOTP = (): string => {
//   return Math.floor(100000 + Math.random() * 900000).toString();
// };

// /* =========================
//    AUTH HELPER
// ========================= */
// type JWTPayload = {
//   _id: string;
//   role: string;
// };

// type AuthResult = {
//   isAuth: boolean;
//   userId?: string;
//   error?: unknown;
// };

// export const isAuthenticated = async (role: string): Promise<AuthResult> => {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("access_token");

//     // ❌ No token
//     if (!token?.value) {
//       return { isAuth: false };
//     }

//     // ❌ Missing secret
//     const secret = process.env.SECRET_KEY;
//     if (!secret) {
//       throw new Error("SECRET_KEY is not defined");
//     }

//     // ✅ Verify token
//     const { payload } = await jwtVerify(
//       token.value,
//       new TextEncoder().encode(secret)
//     );

//     const user = payload as JWTPayload;

//     // ❌ Role mismatch
//     if (user.role !== role) {
//       return { isAuth: false };
//     }

//     // ✅ Success
//     return {
//       isAuth: true,
//       userId: user._id,
//     };
//   } catch (error) {
//     return {
//       isAuth: false,
//       error,
//     };
//   }
// };

import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/* ================= RESPONSE ================= */

export const response = (
  success: boolean,
  statusCode: number,
  message: string,
  data: unknown = {}
) => {
  return NextResponse.json(
    { success, statusCode, message, data },
    { status: statusCode }
  );
};

/* ================= ERROR ================= */

export const catchError = (error: unknown, customMessage?: string) => {
  let message = "Internal server error";
  let statusCode = 500;

  if (typeof error === "object" && error !== null) {
    const err = error as any;

    if (err.code === 11000) {
      message = "Duplicate field error";
      statusCode = 400;
    } else {
      message = err.message || message;
      statusCode = err.statusCode || 500;
    }
  }

  return NextResponse.json(
    {
      success: false,
      statusCode,
      message: customMessage || message,
    },
    { status: statusCode }
  );
};

/* ================= AUTH ================= */

type JWTPayload = {
  _id: string;
  role: string;
};

export const isAuthenticated = async (role: string) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token");

    if (!token?.value) {
      return { isAuth: false };
    }

    const secret = process.env.SECRET_KEY;
    if (!secret) throw new Error("SECRET_KEY missing");

    const { payload } = await jwtVerify(
      token.value,
      new TextEncoder().encode(secret)
    );

    const user = payload as JWTPayload;

    if (user.role !== role) {
      return { isAuth: false };
    }

    return {
      isAuth: true,
      userId: user._id,
    };
  } catch {
    return { isAuth: false };
  }
};
