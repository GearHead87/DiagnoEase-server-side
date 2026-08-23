import type { Request, Response } from "express";
import { collections } from "../config/database";
import type { BannerDocument } from "../types/domain";
import { toObjectId } from "../utils/object-id";

export const createBanner = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const result = await collections
    .banners()
    .insertOne(request.body as BannerDocument);
  return response.status(201).json(result);
};

export const getBanners = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.banners().find().toArray());

export const deleteBanner = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections
      .banners()
      .deleteOne({ _id: toObjectId(request.params.id) }),
  );

export const activateBanner = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  await collections.banners().updateMany({}, { $set: { isActive: false } });
  const result = await collections.banners().updateOne(
    { _id: toObjectId(request.params.id) },
    { $set: { isActive: true } },
  );
  return response.json(result);
};

export const getActiveBanner = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.banners().findOne({ isActive: true }));
