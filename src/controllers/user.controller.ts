import type { Request, Response } from "express";
import { collections } from "../config/database";
import type { UserDocument } from "../types/domain";
import { toObjectId } from "../utils/object-id";

export const createUser = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const result = await collections.users().insertOne(request.body as UserDocument);
  return response.status(201).json(result);
};

export const getUsers = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.users().find().toArray());

export const getUserByEmail = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const user = await collections.users().findOne({ email: request.params.email });
  return response.json(user);
};

export const updateUser = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const { _id, ...updates } = request.body as UserDocument;
  const result = await collections.users().updateOne(
    { _id: toObjectId(request.params.id) },
    { $set: updates },
  );
  return response.json(result);
};
