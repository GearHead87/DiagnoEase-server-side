import type { Document, ObjectId } from "mongodb";

export interface UserDocument extends Document {
  _id?: ObjectId;
  email: string;
  role?: "admin" | "user";
}

export interface TestDocument extends Document {
  _id?: ObjectId;
  name?: string;
  image?: string;
  description?: string;
  price?: number | string;
  date?: string;
  slots?: number;
}

export interface AppointmentDocument extends Document {
  _id?: ObjectId;
  status?: "pending" | "delivered" | string;
  testData: {
    _id: string;
    name?: string;
    image?: string;
    description?: string;
    price?: number | string;
    date?: string;
    slots?: number;
  };
  user: {
    email: string;
  };
  result?: string;
  resultDeliveryDate?: string;
}

export interface BannerDocument extends Document {
  _id?: ObjectId;
  isActive?: boolean;
}

export interface JwtUser {
  email: string;
  [key: string]: unknown;
}
