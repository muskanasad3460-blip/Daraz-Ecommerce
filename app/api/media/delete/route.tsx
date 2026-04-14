import cloudinary from "@/lib/cloudinary";
import { connectDB } from "@/lib/databaseConnection";
import { catchError, isAuthenticated, response } from "@/lib/helperFunction";
import mediaModel from "@/models/Media.model";
import mongoose from "mongoose";
export async function PUT(req: Request) {
  try {
    const auth = await isAuthenticated("admin");
    if (!auth.isAuth) {
      return response(false, 403, "Unauthorized.");
    }
    await connectDB();

    const payload = await req.json();
    const ids = payload.ids || [];
    const deleteType = payload.deleteType;

    if (!Array.isArray(ids) || ids.length === 0) {
      return response(false, 400, "Invalid or empty id list.");
    }

    const media = await mediaModel.find({ _id: { $in: ids } }).lean();
    if (!media.length) {
      return response(false, 404, "Data not found");
    }
    if (!["SD", "RSD"].includes(deleteType)) {
      return response(false, 400, "Invalid delete operation");
    }
    if (deleteType === "SD") {
      await mediaModel.updateMany(
        { _id: { $in: ids } },
        { $set: { deleteAt: new Date().toDateString() } }
      );
    } else {
      await mediaModel.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } }
      );
    }
    return response(
      true,
      200,
      deleteType === "SD" ? "Data moved into trash." : "Date restored"
    );
  } catch (error) {
    return catchError(error);
  }
}

export async function DELETE(req: Request) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const auth = await isAuthenticated("admin");
    if (!auth.isAuth) {
      return response(false, 403, "Unauthorized.");
    }
    await connectDB();

    const payload = await req.json();
    const ids = payload.ids || [];
    const deleteType = payload.deleteType;

    if (!Array.isArray(ids) || ids.length === 0) {
      return response(false, 400, "Invalid or empty id list.");
    }

    const media = await mediaModel
      .find({ _id: { $in: ids } })
      .session(session)
      .lean();
    if (!media.length) {
      return response(false, 404, "Data not found");
    }
    if (!deleteType === "PD") {
      return response(false, 400, "Invalid delete operation");
    }
    await mediaModel.deleteMany({ _id: { $in: ids } }).session(session);

    const publicIds = media.map((m) => m.public_id);
    try {
      await cloudinary.api.delete_resources(publicIds);
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
    }
    await session.commitTransaction();
    session.endSession();

    return response(true, 200, "Date deleted permanantly");
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return catchError(error);
  }
}
