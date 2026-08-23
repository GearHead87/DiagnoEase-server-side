import { Router } from "express";
import {
  getDistricts,
  getUpazilas,
} from "../controllers/location.controller";
import { asyncHandler } from "../utils/async-handler";

export const locationRouter = Router();

locationRouter.get("/districts", asyncHandler(getDistricts));
locationRouter.get("/upazilas", asyncHandler(getUpazilas));
