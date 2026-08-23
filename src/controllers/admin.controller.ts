import type { Request, Response } from "express";
import { collections } from "../config/database";

interface BookedTestStat {
  name: string;
  count: number;
}

interface DeliveryStat {
  status: string;
  count: number;
}

export const getAdminStats = async (
  _request: Request,
  response: Response,
): Promise<Response> => {
  const bookedTestPipeline = [
    {
      $group: {
        _id: "$testData._id",
        name: { $first: "$testData.name" },
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 10 },
    { $project: { _id: 0, name: 1, count: 1 } },
  ];
  const deliveryStatusPipeline = [
    { $group: { _id: "$status", count: { $sum: 1 } } },
    { $project: { _id: 0, status: "$_id", count: 1 } },
  ];

  const [bookedTests, deliveryStatuses] = await Promise.all([
    collections
      .appointments()
      .aggregate<BookedTestStat>(bookedTestPipeline)
      .toArray(),
    collections
      .appointments()
      .aggregate<DeliveryStat>(deliveryStatusPipeline)
      .toArray(),
  ]);

  const mostlyBookedChartData: Array<[string, string | number]> = bookedTests.map(
    ({ name, count }) => [name, count],
  );
  mostlyBookedChartData.unshift(["Test Name", "Total Booked"]);

  const deliveryData: Array<[string, string | number]> = deliveryStatuses.map(
    ({ status, count }) => [status, count],
  );
  deliveryData.unshift(["Delivery Status", "count"]);

  return response.json({
    mostlyBookedChartData,
    // Kept for compatibility with the existing client response contract.
    deliverySatusChartData: deliveryData,
  });
};
