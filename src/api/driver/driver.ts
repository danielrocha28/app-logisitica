
import { api } from "encore.dev/api";
import * as auth from "~encore/auth";
import { Topic } from "encore.dev/pubsub";

import { MongoClientDBInit } from "@/infra/db";
import {
  UpdateDriverHistoryDTO
} from "@/interfaces/driver-history.interface";
import {
  GetDriverDTO,
  GetDriverResponse,
  GetDriversByStatusDTO,
  UpdateDriverStatusDTO,
  GetDriversByStatusResponse,
  UpdateDriverStatusResponse
} from "@/interfaces/driver.interface";
import { DriverService } from "@/services/driver.service";

const { mongodb } = await MongoClientDBInit();
const service = new DriverService(mongodb);

export const getDriver = api<GetDriverDTO, GetDriverResponse>(
  { expose: true, method: "GET", path: "/driver/:id", auth: true },
  async (params) => (await service.getDriver(params))
);

export const getDriversByStatus = api<GetDriversByStatusDTO, GetDriversByStatusResponse>(
  { expose: true, method: "GET", path: "/drivers/:status", auth: true },
  async (params) => (await service.getDriversByStatus(params))
);

export const updateDriverStatus = api<UpdateDriverStatusDTO, UpdateDriverStatusResponse>(
  { expose: true, method: "PATCH", path: "/driver/:id/:status", auth: true },
  async (params) => {
    const changes = await service.updateStatus(params);
    const { userID } = auth.getAuthData()!;
    await DriverHasBeenUpdatedTopic.publish({ driverID: params.id, operatorID: userID, history: changes.history });
    return { message: `The driver is ${params.status}` };
  }
);


// Pub/Sub

// when a driver has been updated
export const DriverHasBeenUpdatedTopic = new Topic<UpdateDriverHistoryDTO>("driver-updated", {
  deliveryGuarantee: "at-least-once",
});