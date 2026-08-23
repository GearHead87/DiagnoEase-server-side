import { Router } from "express";
import { getAdminStats } from "../controllers/admin.controller";
import { verifyAdmin, verifyToken } from "../middleware/auth.middleware";
import { asyncHandler } from "../utils/async-handler";

export const adminRouter = Router();

adminRouter.get(
  "/admin-stat",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(getAdminStats),
);
