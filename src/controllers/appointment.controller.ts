import type { Filter } from "mongodb";
import type { Request, Response } from "express";
import { collections } from "../config/database";
import type { AppointmentDocument } from "../types/domain";
import { ApiError } from "../utils/api-error";
import { toObjectId } from "../utils/object-id";

export const createBooking = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const booking = request.body as AppointmentDocument;
  if (!booking.testData?._id || !booking.user?.email) {
    throw new ApiError(400, "Booking test and user details are required");
  }

  const testId = toObjectId(booking.testData._id);
  const slotUpdate = await collections.tests().updateOne(
    { _id: testId, slots: { $gt: 0 } },
    { $inc: { slots: -1 } },
  );
  if (!slotUpdate.modifiedCount) {
    throw new ApiError(409, "No slots are available for this test");
  }

  try {
    await collections.appointments().insertOne(booking);
  } catch (error) {
    await collections.tests().updateOne({ _id: testId }, { $inc: { slots: 1 } });
    throw error;
  }

  return response.status(200).json({
    success: true,
    message: "Appointment Booked Successfully",
  });
};

export const deleteBooking = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections
      .appointments()
      .deleteOne({ _id: toObjectId(request.params.id) }),
  );

export const getAppointmentsByTest = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const query: Filter<AppointmentDocument> = {
    "testData._id": request.params.testId,
  };
  if (typeof request.query.email === "string" && request.query.email) {
    query["user.email"] = request.query.email;
  }
  return response.json(await collections.appointments().find(query).toArray());
};

export const getUpcomingAppointments = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections
      .appointments()
      .find({ "user.email": request.params.email, status: "pending" })
      .toArray(),
  );

export const getTestResults = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections
      .appointments()
      .find({ "user.email": request.params.email, status: "delivered" })
      .toArray(),
  );

export const getUserAppointments = async (
  request: Request,
  response: Response,
): Promise<Response> =>
  response.json(
    await collections
      .appointments()
      .find({ "user.email": request.params.email })
      .toArray(),
  );

export const getFeaturedTests = async (
  _request: Request,
  response: Response,
): Promise<Response> => {
  const pipeline = [
    {
      $group: {
        _id: "$testData._id",
        name: { $first: "$testData.name" },
        image: { $first: "$testData.image" },
        description: { $first: "$testData.description" },
        price: { $first: "$testData.price" },
        date: { $first: "$testData.date" },
        slots: { $first: "$testData.slots" },
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 5 },
    {
      $project: {
        _id: 1,
        name: 1,
        image: 1,
        description: 1,
        price: 1,
        date: 1,
        slots: 1,
        count: 1,
      },
    },
  ];
  return response.json(
    await collections.appointments().aggregate(pipeline).toArray(),
  );
};

export const submitReport = async (
  request: Request,
  response: Response,
): Promise<Response> => {
  const report = request.body as {
    result?: string;
    resultDeliveryDate?: string;
  };
  const result = await collections.appointments().updateOne(
    {
      _id: toObjectId(request.params.id),
      "user.email": request.params.email,
    },
    {
      $set: {
        result: report.result,
        resultDeliveryDate: report.resultDeliveryDate,
        status: "delivered",
      },
    },
  );
  return response.json(result);
};
