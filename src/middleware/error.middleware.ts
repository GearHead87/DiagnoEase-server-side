import type { ErrorRequestHandler, RequestHandler } from "express";
import { MongoServerError } from "mongodb";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";

export const notFound: RequestHandler = (request, response) => {
  response.status(404).json({
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
};

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  _next,
) => {
  let statusCode = 500;
  let message = "Internal server error";
  let details: unknown;

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    details = error.details;
  } else if (error instanceof MongoServerError && error.code === 11000) {
    statusCode = 409;
    message = "Resource already exists";
  }

  const body: Record<string, unknown> = { message };
  if (details !== undefined) body.details = details;
  if (env.nodeEnv !== "production" && error instanceof Error) {
    body.stack = error.stack;
  }

  response.status(statusCode).json(body);
};
