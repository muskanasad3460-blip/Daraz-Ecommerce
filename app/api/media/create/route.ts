// // import cloudinary from "@/lib/cloudinary";
// // import { connectDB } from "@/lib/databaseConnection";
// // import { catchError, isAuthenticated, response } from "@/lib/helperFunction";
// // import mediaModel from "@/models/Media.model";

// // export async function POST(req: Request) {
// //   const payload = await req.json();
// //   try {
// //     const auth = await isAuthenticated("admin");
// //     if (!auth.isAuth) {
// //       return response(false, 403, "Unauthorized");
// //     }
// //     await connectDB();
// //     const newMedia = await mediaModel.insertMany(payload);
// //     return response(true, 200, "Media upload successfully", newMedia);
// //   } catch (error) {
// //     if (payload && payload.length > 0) {
// //       const publicIds = payload.map((data) => data.public_id);
// //       try {
// //         await cloudinary.api.delete_resources(publicIds);
// //       } catch (deleteError) {
// //         error.cloudinary = deleteError;
// //       }
// //     }
// //     return catchError(error);
// //   }
// // }

// import cloudinary from "@/lib/cloudinary";
// import { connectDB } from "@/lib/databaseConnection";
// import { catchError, isAuthenticated, response } from "@/lib/helperFunction";
// import mediaModel from "@/models/Media.model";

// /* =========================
//    TYPE
// ========================= */
// type MediaPayload = {
//   public_id: string;
//   secure_url: string;
//   asset_id?: string;
//   thumbnail_url?: string;
// };

// export async function POST(req: Request) {
//   let payload: MediaPayload[] = [];

//   try {
//     payload = await req.json();
//     console.log("payload: ", payload);

//     const auth = await isAuthenticated("admin");
//     if (!auth.isAuth) {
//       return response(false, 403, "Unauthorized");
//     }

//     await connectDB();

//     const newMedia = await mediaModel.insertMany(payload);

//     return response(true, 200, "Media uploaded successfully", newMedia);
//   } catch (error: unknown) {
//     if (Array.isArray(payload) && payload.length > 0) {
//       const publicIds = payload.map((item) => item.public_id);

//       try {
//         await cloudinary.api.delete_resources(publicIds);
//       } catch (deleteError) {
//         console.error("Cloudinary delete failed:", deleteError);
//       }
//     }

//     return catchError(error);
//   }
// }

import cloudinary from "@/lib/cloudinary";
import { connectDB } from "@/lib/databaseConnection";
import { catchError, response } from "@/lib/helperFunction";
import mediaModel from "@/models/Media.model";

type MediaPayload = {
  public_id: string;
  secure_url: string;
  asset_id?: string;
  thumbnail_url?: string;
};

export async function POST(req: Request) {
  let payload: MediaPayload[] = [];

  try {
    payload = await req.json();

    await connectDB();

    // ✅ Fix data before saving
    const formattedPayload = payload.map((item) => ({
      asset_id: item.asset_id,
      public_id: item.public_id,
      path: item.secure_url, // ✅ required field
      thumbnail_url: item.thumbnail_url || item.secure_url,
    }));

    const newMedia = await mediaModel.insertMany(formattedPayload);

    return response(true, 200, "Media uploaded successfully", newMedia);
  } catch (error) {
    // rollback cloudinary
    if (Array.isArray(payload) && payload.length > 0) {
      const publicIds = payload.map((item) => item.public_id);
      await cloudinary.api.delete_resources(publicIds);
    }

    return catchError(error);
  }
}
