import { Router } from "express";
import {
  activateBanner,
  createBanner,
  deleteBanner,
  getActiveBanner,
  getBanners,
} from "../controllers/banner.controller";
import { verifyAdmin, verifyToken } from "../middleware/auth.middleware";
import { requireJsonBody } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/async-handler";

export const bannerRouter = Router();

bannerRouter.post(
  "/banner",
  verifyToken,
  asyncHandler(verifyAdmin),
  requireJsonBody,
  asyncHandler(createBanner),
);
bannerRouter.get("/banner", asyncHandler(getBanners));
bannerRouter.delete(
  "/banner/:id",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(deleteBanner),
);
bannerRouter.put(
  "/banner/:id/activate",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(activateBanner),
);
bannerRouter.get("/active-banner", asyncHandler(getActiveBanner));
