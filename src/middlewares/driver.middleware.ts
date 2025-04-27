import { MongoClientDBInit } from "@/infra/db";
import { APIError, middleware } from "encore.dev/api";
import * as auth from "~encore/auth";
import { DriverStatusEnum } from "@/interfaces/driver-model.interface"; 

const { mongodb } = await MongoClientDBInit();

export const DriverMiddleware = middleware({ target: { auth: true } }, async (req, next) => {
  const response = await next(req);
  const { userID } = auth.getAuthData()!;
  const driver = await mongodb.Driver.findOne({ userID });

  if (!driver || driver.status !== DriverStatusEnum.ACTIVE) {
    throw APIError.unauthenticated("Driver did not find or it is not active.");
  }

  return response;
});
