import { MongoClientDB } from "@/infra/db";
import { UpdateDriverHistoryDTO, UpdateDriverHistoryResponse } from "@/interfaces/driver-history.interface"
import { APIError } from "encore.dev/api";

export class DriverHistoryService {
  constructor(private mongodb: MongoClientDB) {}

  async updateDriverHistory(
    payload: UpdateDriverHistoryDTO,
  ): Promise<UpdateDriverHistoryResponse> {
    const { driverID, history, operatorID } = payload;

    const driver = await this.mongodb.Driver.findById(driverID);
    if (!driver) throw APIError.notFound("Driver not found.");

    var driverHistory = await this.mongodb.DriverHistory.findOne({ driverID, operatorID });
    if (!driverHistory) {
      await this.mongodb.DriverHistory
        .create({
          driverID,
          operatorID,
          history: [history]
        });
    } else {
      await this.mongodb.DriverHistory
        .updateOne({ _id: driverHistory.id }, { $addToSet: { history: [...driverHistory.history, history] }});
    }

    return { message: "The driver history has been recorded." };
  }
}