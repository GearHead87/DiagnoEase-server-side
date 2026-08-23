import { Router } from "express";
import { getRecommendations } from "../controllers/recommendation.controller";
import { asyncHandler } from "../utils/async-handler";

export const recommendationRouter = Router();

recommendationRouter.get(
  "/recommendations",
  asyncHandler(getRecommendations),
);
