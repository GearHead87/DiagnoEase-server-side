import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { collections } from "../config/database";
import { env } from "../config/env";
import type { JwtUser } from "../types/domain";
import { ApiError } from "../utils/api-error";

export const verifyToken = (
  request: Request,
  _response: Response,
  next: NextFunction,
): void => {
  const [scheme, token] = (request.headers.authorization ?? "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new ApiError(401, "Unauthorized access"));
  }

  try {
    const decoded = jwt.verify(token, env.accessTokenSecret);
    if (
      typeof decoded === "string" ||
      typeof decoded.email !== "string" ||
      !decoded.email
    ) {
      return next(new ApiError(401, "Unauthorized access"));
    }
    request.user = decoded as JwtUser;
    next();
  } catch {
    next(new ApiError(401, "Unauthorized access"));
  }
};

export const verifyAdmin = async (
  request: Request,
  _response: Response,
  next: NextFunction,
): Promise<void> => {
  if (!request.user?.email) {
    return next(new ApiError(401, "Unauthorized access"));
  }

  const user = await collections.users().findOne({ email: request.user.email });
  if (user?.role !== "admin") {
    return next(new ApiError(403, "Forbidden access"));
  }
  next();
};
