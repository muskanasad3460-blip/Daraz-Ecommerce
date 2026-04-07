import { NextResponse } from "next/server";

type ResponseType = {
  success: boolean;
  statusCode: number;
  message: string;
  data?: any;
};

export const response = (
  success: boolean,
  statusCode: number,
  message: string,
  data: any = {}
) => {
  return NextResponse.json(
    {
      success,
      statusCode,
      message,
      data,
    },
    { status: statusCode }
  );
};

// export const catchError = (error: any, customMessage?: string) => {
//   // ✅ Mongo duplicate key error
//   if (error?.code === 11000) {
//     const keys = Object.keys(error.keyPattern || {}).join(", ");
//     error.message = `Duplicate field: ${keys}. These values must be unique`;
//   }

//   let errorObj: { message: string; error?: any };

//   if (process.env.NODE_ENV === "development") {
//     errorObj = {
//       message: error.message || "Something went wrong",
//       error,
//     };
//   } else {
//     errorObj = {
//       message: customMessage || "Internal server error",
//     };
//   }

//   // ❌ error.code may be undefined → fallback to 500
//   const statusCode = error?.statusCode || error?.code || 500;

//   return response(false, statusCode, errorObj.message, errorObj);
// };

export const catchError = (error: any, customMessage?: string) => {
  if (error?.code === 11000) {
    const keys = Object.keys(error.keyPattern || {}).join(", ");
    error.message = `Duplicate field: ${keys}`;
  }

  let errorObj: { message: string; error?: any };

  if (process.env.NODE_ENV === "development") {
    errorObj = {
      message: error.message || "Something went wrong",
      error,
    };
  } else {
    errorObj = {
      message: customMessage || "Internal server error",
    };
  }

  const statusCode =
    typeof error?.statusCode === "number" &&
    error.statusCode >= 200 &&
    error.statusCode <= 599
      ? error.statusCode
      : 500;

  return response(false, statusCode, errorObj.message, errorObj);
};
