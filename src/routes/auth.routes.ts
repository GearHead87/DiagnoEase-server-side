import { Router } from "express";
import { createToken, logout } from "../controllers/auth.controller";
import { requireJsonBody } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/async-handler";

export const authRouter = Router();

authRouter.post("/jwt", requireJsonBody, asyncHandler(createToken));
authRouter.post("/logout", asyncHandler(logout));
