import { Router } from "express";
import {
  createUser,
  getUserByEmail,
  getUsers,
  updateUser,
} from "../controllers/user.controller";
import { verifyAdmin, verifyToken } from "../middleware/auth.middleware";
import { requireJsonBody } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/async-handler";

export const userRouter = Router();

userRouter.post("/user", requireJsonBody, asyncHandler(createUser));
userRouter.get(
  "/users",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(getUsers),
);
userRouter.get("/user/:email", verifyToken, asyncHandler(getUserByEmail));
userRouter.patch(
  "/user/:id",
  verifyToken,
  requireJsonBody,
  asyncHandler(updateUser),
);
