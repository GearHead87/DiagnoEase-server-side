import type { RequestHandler } from "express";
import { ApiError } from "../utils/api-error";

export const requireJsonBody: RequestHandler = (request, _response, next) => {
  if (
    !request.body ||
    typeof request.body !== "object" ||
    Array.isArray(request.body)
  ) {
    return next(new ApiError(400, "A JSON object body is required"));
  }
  next();
};
