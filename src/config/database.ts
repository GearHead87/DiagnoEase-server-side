import { MongoClient, ServerApiVersion } from "mongodb";
import { env } from "./env";
import type {
  AppointmentDocument,
  BannerDocument,
  TestDocument,
  UserDocument,
} from "../types/domain";

let client: MongoClient | undefined;

const getClient = (): MongoClient => {
  if (!client) {
    client = new MongoClient(env.mongoUri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
  }
  return client;
};

const getDatabase = () => getClient().db("DiagnoEaseDB");

export const collections = {
  districts: () => getDatabase().collection("districts"),
  upazilas: () => getDatabase().collection("upazilas"),
  users: () => getDatabase().collection<UserDocument>("users"),
  tests: () => getDatabase().collection<TestDocument>("tests"),
  appointments: () =>
    getDatabase().collection<AppointmentDocument>("appointments"),
  banners: () => getDatabase().collection<BannerDocument>("banners"),
  recommendations: () => getDatabase().collection("recommendations"),
};

export const connectDatabase = async (): Promise<void> => {
  await getClient().connect();
  await getClient().db("admin").command({ ping: 1 });
};

export const closeDatabase = async (): Promise<void> => {
  await client?.close();
  client = undefined;
};
