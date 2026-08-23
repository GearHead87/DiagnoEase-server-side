import type { Filter } from "mongodb";
import type { Request, Response } from "express";
import { collections } from "../config/database";
import type { TestDocument } from "../types/domain";
import { ApiError } from "../utils/api-error";
import { toObjectId } from "../utils/object-id";

const positiveInteger = (
  value: unknown,
  fallback: number,
  maximum = Number.MAX_SAFE_INTEGER,
): number => {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new ApiError(400, "Page and size must be positive integers");
  }
  return Math.min(parsed, maximum);
};

export const createTest = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const result = await collections.tests().insertOne(request.body as TestDocument);
  return response.status(201).json(result);
};

export const getTests = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.tests().find().toArray());

export const getAvailableTests = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const page = positiveInteger(request.query.page, 1);
  const size = positiveInteger(request.query.size, 10, 100);
  const filterDate = request.query.filterDate;
  let query: Filter<TestDocument> = {
    date: { $gte: new Date().toISOString() },
  };

  if (typeof filterDate === "string" && filterDate) {
    const startOfDay = new Date(filterDate);
    const endOfDay = new Date(filterDate);
    if (Number.isNaN(startOfDay.getTime())) {
      throw new ApiError(400, "filterDate must be a valid date");
    }
    startOfDay.setUTCHours(0, 0, 0, 0);
    endOfDay.setUTCHours(23, 59, 59, 999);
    query = {
      date: {
        $gte: startOfDay.toISOString(),
        $lte: endOfDay.toISOString(),
      },
    };
  }

  const [data, totalTests] = await Promise.all([
    collections
      .tests()
      .find(query)
      .skip((page - 1) * size)
      .limit(size)
      .toArray(),
    collections.tests().countDocuments(query),
  ]);

  return response.json({ data, totalTests });
};

export const getTestById = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections.tests().findOne({ _id: toObjectId(request.params.id) }),
  );

export const updateTest = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const { _id, ...updates } = request.body as TestDocument;
  const result = await collections.tests().updateOne(
    { _id: toObjectId(request.params.id) },
    { $set: updates },
  );
  return response.json(result);
};

export const deleteTest = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections.tests().deleteOne({ _id: toObjectId(request.params.id) }),
  );
