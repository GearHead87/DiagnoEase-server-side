import { ObjectId } from "mongodb";
import { ApiError } from "./api-error";

export const toObjectId = (value: string): ObjectId => {
  if (!ObjectId.isValid(value)) {
    throw new ApiError(400, "Invalid resource identifier");
  }
  return new ObjectId(value);
};
