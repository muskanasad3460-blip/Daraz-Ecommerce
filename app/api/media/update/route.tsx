import { connectDB } from "@/lib/databaseConnection";
import { isAuthenticated, response } from "@/lib/databaseConnectionn";
import { catchError } from "@/lib/helperFunction";
import { zSchema } from "@/lib/zodSchema";
import mediaModel from "@/models/Media.model";
import { isValidObjectId } from "mongoose";

export async function PUT(request: Request) {
  try {
    const auth = await isAuthenticated("admin");
    if (!auth.isAuth) {
      return response(false, 403, "Unauthorized");
    }
    await connectDB();

    const payload = await request.json();
    const { _id: alt, title } = payload;

    const schema = zSchema.pick({
      _id: true,
      alt: true,
      title: true,
    });

    const validate = schema.safeParse(payload);
    if (!validate.success) {
      return response(false, 400, "Invalid,or missing data", validate.error);
    }
    const { _id, alt, title } = validate.data;
    if (!isValidObjectId(_id)) {
      return response(false, 400, "Invalid object id.");
    }

    const getMedia = await mediaModel.findById(_id);
    if (!getMedia) {
      return response(false, 404, "Media not found");
    }
    getMedia.alt = alt;
    getMedia.title = title;

    await getMedia.save();

    return response(true, 200, "Media update successfully ");
  } catch (error) {
    return catchError(error);
  }
}
