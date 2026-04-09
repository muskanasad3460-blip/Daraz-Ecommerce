// import { catchError } from "@/lib/helperFunction";
// import { NextResponse } from "next/server";
// import cloudinary from "@/lib/cloudinary";

// export async function POST(req: Request) {
//   try {
//     const payload = await req.json();
//     const { paramsToSign } = payload;

//     const signature = cloudinary.utils.api_sign_request(
//       paramsToSign,
//       process.env.CLOUDINARY_SECRET_KEY
//     );
//     return NextResponse.json({ signature });
//   } catch (error) {
//     return catchError(error);
//   }
// }

import { catchError } from "@/lib/helperFunction";
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { paramsToSign } = body as {
      paramsToSign: Record<string, string>;
    };

    // ✅ Validate
    if (!paramsToSign) {
      return NextResponse.json(
        { success: false, message: "Missing paramsToSign" },
        { status: 400 }
      );
    }

    const secret = process.env.CLOUDINARY_SECRET_KEY;

    // ✅ Fix TS error (undefined check)
    if (!secret) {
      throw new Error("CLOUDINARY_SECRET_KEY is not defined");
    }

    const signature = cloudinary.utils.api_sign_request(paramsToSign, secret);

    return NextResponse.json({
      success: true,
      signature,
    });
  } catch (error) {
    return catchError(error);
  }
}
