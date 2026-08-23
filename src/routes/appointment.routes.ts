import { Router } from "express";
import {
  createBooking,
  deleteBooking,
  getAppointmentsByTest,
  getFeaturedTests,
  getTestResults,
  getUpcomingAppointments,
  getUserAppointments,
  submitReport,
} from "../controllers/appointment.controller";
import { verifyAdmin, verifyToken } from "../middleware/auth.middleware";
import { requireJsonBody } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/async-handler";

export const appointmentRouter = Router();

appointmentRouter.post(
  "/booking",
  verifyToken,
  requireJsonBody,
  asyncHandler(createBooking),
);
appointmentRouter.delete(
  "/booking/:id",
  verifyToken,
  asyncHandler(deleteBooking),
);
appointmentRouter.get(
  "/appointments/:testId",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(getAppointmentsByTest),
);
appointmentRouter.get(
  "/upcomming-appointments/:email",
  verifyToken,
  asyncHandler(getUpcomingAppointments),
);
appointmentRouter.get(
  "/upcoming-appointments/:email",
  verifyToken,
  asyncHandler(getUpcomingAppointments),
);
appointmentRouter.get(
  "/test-results/:email",
  verifyToken,
  asyncHandler(getTestResults),
);
appointmentRouter.get(
  "/user-appointments/:email",
  verifyToken,
  asyncHandler(verifyAdmin),
  asyncHandler(getUserAppointments),
);
appointmentRouter.get("/featured-tests", asyncHandler(getFeaturedTests));
appointmentRouter.patch(
  "/report-submit/:email/:id",
  verifyToken,
  asyncHandler(verifyAdmin),
  requireJsonBody,
  asyncHandler(submitReport),
);
