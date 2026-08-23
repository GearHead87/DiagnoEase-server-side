import type { Request, Response } from "express";
import { getStripe } from "../config/stripe";
import { ApiError } from "../utils/api-error";

export const createPaymentIntent = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const price = Number(request.body.price);
  const amount = Math.round(price * 100);

  if (!Number.isFinite(price) || amount < 1) {
    throw new ApiError(400, "Price must be a positive number");
  }

  const paymentIntent = await getStripe().paymentIntents.create({
    amount,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
  });

  return response.json({ clientSecret: paymentIntent.client_secret });
};
