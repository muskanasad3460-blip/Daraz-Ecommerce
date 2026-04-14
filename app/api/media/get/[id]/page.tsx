import { connectDB } from "@/lib/databaseConnection";
import { isAuthenticated, response } from "@/lib/databaseConnectionn";
import { catchError } from "@/lib/helperFunction";
import mediaModel from "@/models/Media.model";
import { isValidObjectId } from "mongoose";

export async function GET(request: Request, { params }) {
  try {
    const auth = await isAuthenticated("admin");
    if (!auth.isAuth) {
      return response(false, 403, "Unauthorized");
    }
    await connectDB();

    const getParams = await params;
    const id = getParams.id;

    const filter = {
      deletedAt: null,
    };

    if (!isValidObjectId(id)) {
      return response(false, 400, "Invalid object id.");
    }
    filter._id = id;

    const getMedia = await mediaModel.findOne(filter).lean();

    if (!getMedia) {
      return response(false, 404, "Media not found.");
    }
    return response(true, 200, "Media found.", getMedia);
  } catch (error) {
    return catchError(error);
  }
}
