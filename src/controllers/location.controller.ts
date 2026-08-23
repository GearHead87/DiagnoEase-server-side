import type { Request, Response } from "express";
import { collections } from "../config/database";

export const getDistricts = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.districts().find().toArray());

export const getUpazilas = async (
  _request: Request,
  response: Response,
): Promise<Response> =>
  response.json(await collections.upazilas().find().toArray());
