import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";

const cookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: env.nodeEnv === "production" ? ("none" as const) : ("strict" as const),
};

export const createToken = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const payload = request.body as Record<string, unknown>;
  if (typeof payload.email !== "string" || !payload.email) {
    throw new ApiError(400, "Email is required");
  }

  const token = jwt.sign(payload, env.accessTokenSecret, { expiresIn: "365d" });
  return response.json({ token });
};

export const logout = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response
    .clearCookie("token", { ...cookieOptions, maxAge: 0 })
    .json({ success: true });
