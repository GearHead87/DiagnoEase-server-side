import Stripe from "stripe";
import { env } from "./env";

let stripe: Stripe | undefined;

export const getStripe = (): Stripe => {
  stripe ??= new Stripe(env.stripeSecretKey);
  return stripe;
};
