import { Router } from "express";
import { createPaymentIntent } from "../controllers/payment.controller";
import { verifyToken } from "../middleware/auth.middleware";
import { requireJsonBody } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/async-handler";

export const paymentRouter = Router();

paymentRouter.post(
  "/create-payment-intent",
  verifyToken,
  requireJsonBody,
  asyncHandler(createPaymentIntent),
);
