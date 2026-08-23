import type { Request, Response } from "express";
import { collections } from "../config/database";

export const getRecommendations = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.recommendations().find().toArray());
