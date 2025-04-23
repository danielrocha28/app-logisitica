import { MongoClientDB } from "@/infra/db";
import { UpdateDriverHistoryDTO } from "@/interfaces/driver-history.interface";
import { DriverStatusEnum } from "@/interfaces/driver-model.interface";
import {
  GetDriverDTO,
  GetDriverResponse,
  GetDriversByStatusDTO,
  GetDriversByStatusResponse,
  UpdateDriverStatusDTO,
  UpdateDriverStatusResponse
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

  async updateStatus(payload: UpdateDriverStatusDTO): Promise<Omit<UpdateDriverHistoryDTO, 'operatorID' | 'driverID'>> {
    const { id, status } = payload;
    const driver = await this.mongodb.Driver.findById(id);

    const validStatus = Object.values(DriverStatusEnum);

    if (!driver) { throw APIError.notFound('Driver not found.'); }
    if (!validStatus.includes(status as DriverStatusEnum)) { throw APIError.invalidArgument('The field "status" is not correct.'); }

    await this.mongodb.Driver.updateOne({ _id: id }, { $set: { status } });
    return { history: { new: { status: (status as DriverStatusEnum) }, old: { status: driver.status } } };
  }
};