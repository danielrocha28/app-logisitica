import { MongoClientDB } from "@/infra/db";
import {
  GetDriverDTO,
  GetDriverResponse,
  GetDriversByStatusDTO,
  GetDriversByStatusResponse
} from "@/interfaces/driver.interface";
import { APIError } from "encore.dev/api";

export class DriverService {
  constructor(private mongodb: MongoClientDB) {}

  async getDriver(params: GetDriverDTO): Promise<GetDriverResponse> {
    const { id } = params;

    const driver = await this.mongodb.Driver.findById(id).populate('user').exec();
    if (!driver) { throw APIError.notFound("Driver not found."); }

    const driverObject = driver.toPersistedObject();
    const userObject = driver.user!.toPersistedObject();

    return {
      driver: driverObject,
      user: userObject
    };

  }

  async getDriversByStatus(payload: GetDriversByStatusDTO): Promise<GetDriversByStatusResponse> {
    const { status } = payload;
    const drivers = await this.mongodb.Driver.find({ status }).populate('user').exec();

    return {
      drivers: drivers.map((driver) => {
        const driverObject = driver.toPersistedObject();
        const userObject = driver.user!.toPersistedObject();
        return {
          driver: driverObject,
          user: userObject
        };
      })
    };

  }
}
