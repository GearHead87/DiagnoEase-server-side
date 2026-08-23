import { Router } from "express";
import {
  createTest,
  deleteTest,
  getAvailableTests,
  getTestById,
  getTests,
  updateTest,
} from "../controllers/test.controller";
import { verifyAdmin, verifyToken } from "../middleware/auth.middleware";
import { requireJsonBody } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/async-handler";

export const testRouter = Router();

testRouter.post(
  "/test",
  verifyToken,
  asyncHandler(verifyAdmin),
  requireJsonBody,
  asyncHandler(createTest),
);
testRouter.get(
  "/tests",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(getTests),
);
testRouter.get("/available-tests", asyncHandler(getAvailableTests));
testRouter.get("/test/:id", verifyToken, asyncHandler(getTestById));
testRouter.patch(
  "/test/:id",
  verifyToken,
  asyncHandler(verifyAdmin),
  requireJsonBody,
  asyncHandler(updateTest),
);
testRouter.delete(
  "/test/:id",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(deleteTest),
);
