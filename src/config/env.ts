import "dotenv/config";

const defaultOrigins = [
  "https://diagnoease-1e7b9.web.app",
  "https://diagno-ease-client-side.vercel.app",
  "http://localhost:5173",
  "https://www.cozycabin.space",
];

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const additionalOrigins = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV ?? "development",
  corsOrigins: [...new Set([...defaultOrigins, ...additionalOrigins])],
  get accessTokenSecret(): string {
    return required("ACCESS_TOKEN_SECRET");
  },
  get stripeSecretKey(): string {
    return required("STRIPE_SECRET_KEY");
  },
  get mongoUri(): string {
    if (process.env.MONGODB_URI) {
      return process.env.MONGODB_URI;
    }

    const user = encodeURIComponent(required("DB_USER"));
    const password = encodeURIComponent(required("DB_PASS"));
    return `mongodb+srv://${user}:${password}@cluster0.ahe248t.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
  },
};
