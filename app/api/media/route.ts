// import { connectDB } from "@/lib/databaseConnection";
// import { catchError, isAuthenticated, response } from "@/lib/helperFunction";
// import mediaModel from "@/models/Media.model";
// import { NextResponse, NextRequest } from "next/server";

// export async function GET(req: NextRequest) {
//   try {
//     const auth = await isAuthenticated("admin");
//     if (!auth.isAuth) {
//       return response(false, 403, "Unauthorized");
//     }

//     await connectDB();

//     // ✅ Now works
//     const searchParams = req.nextUrl.searchParams;

//     const page = parseInt(searchParams.get("page") || "0", 10);
//     const limit = parseInt(searchParams.get("limit") || "10", 10);
//     const deleteType = searchParams.get("deleteType");

//     let filter = {};

//     if (deleteType === "SD") {
//       filter = { deletedAt: null };
//     } else if (deleteType === "PD") {
//       filter = { deletedAt: { $ne: null } };
//     }

//     const mediaData = await mediaModel
//       .find(filter)
//       .sort({ createdAt: -1 })
//       .skip(page * limit)
//       .limit(limit)
//       .lean();

//     const totalMedia = await mediaModel.countDocuments(filter);

//     return NextResponse.json({
//       mediaData,
//       hasMore: (page + 1) * limit < totalMedia,
//     });
//   } catch (error) {
//     return catchError(error);
//   }
// }


import { connectDB } from "@/lib/databaseConnection";
import { catchError, isAuthenticated, response } from "@/lib/helperFunction";
import mediaModel from "@/models/Media.model";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const auth = await isAuthenticated("admin");

    if (!auth.isAuth) {
      return response(false, 403, "Unauthorized");
    }

    await connectDB();

    const searchParams = req.nextUrl.searchParams;

    const page = Number(searchParams.get("page") || 0);
    const limit = Number(searchParams.get("limit") || 10);
    const deleteType = searchParams.get("deleteType");

    let filter: Record<string, unknown> = {};

    if (deleteType === "SD") {
      filter = { deletedAt: null };
    } else if (deleteType === "PD") {
      filter = { deletedAt: { $ne: null } };
    }

    const mediaData = await mediaModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(page * limit)
      .limit(limit)
      .lean();

    const totalMedia = await mediaModel.countDocuments(filter);

    return NextResponse.json({
      mediaData,
      hasMore: (page + 1) * limit < totalMedia,
    });
  } catch (error) {
    return catchError(error);
  }
}