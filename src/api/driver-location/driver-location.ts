import { mongodb } from "@/infra/db";
import { DriverLocationService } from "@/services/driver-location.service";
import { GetDriverLocationDTO, GetDriverLocationResponse } from "@/interfaces/driver-location.interface";
import { api } from "encore.dev/api";

if (!mongodb.isConnected) { await mongodb.connect(); }
const service = new DriverLocationService(mongodb);

export const getDriverLocation = api<GetDriverLocationDTO, GetDriverLocationResponse>(
  { expose: true, method: "GET", path: "/driver/:id/tracker", auth: true },
  async (params) => (await service.getDriverLocation(params))
); 