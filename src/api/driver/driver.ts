import { mongodb } from "@/infra/db";
import { GetDriverDTO, GetDriverResponse, GetDriversByStatusDTO, GetDriversByStatusResponse} from "@/interfaces/driver.interface";
import { DriverService } from "@/services/driver.service";
import { api } from "encore.dev/api";

if (!mongodb.isConnected) { await mongodb.connect(); }
const service = new DriverService(mongodb);

export const getDriver = api<GetDriverDTO, GetDriverResponse>(
  { expose: true, method: "GET", path: "/driver/:id", auth: true },
  async (params) => (await service.getDriver(params))
);

export const getDriversByStatus = api<GetDriversByStatusDTO, GetDriversByStatusResponse>(
  { expose: true, method: "GET", path: "/drivers/:status", auth: true },
  async (params) => (await service.getDriversByStatus(params))
);