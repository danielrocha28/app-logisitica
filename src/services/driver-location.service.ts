import { MongoClientDB } from "@/infra/db";
import { DriverLocation } from "@/infra/db/schema/DriverLocation";
import { APIError } from "encore.dev/api";
import {
  TrackDriverLocationDTO,
  GetDriverLocationDTO,
  GetDriverLocationResponse,
} from "@/interfaces/driver-location.interface";

export class DriverLocationService {
  constructor(private mongodb: MongoClientDB) {}

  async trackDriverLocation(payload: TrackDriverLocationDTO["body"]): Promise<void> {
    const { driverID, coordinates } = payload;
  
    if (!driverID || !Array.isArray(coordinates) || coordinates.length !== 2 ||
      typeof coordinates[0] !== "number" ||
      typeof coordinates[1] !== "number") 
      {
      throw APIError.invalidArgument("Invalid tracking data.");
    }
  
    const location: DriverLocation["location"] = {
      type: "Point",
      coordinates, 
    };
  
    const update = {
      location,
      last_update: new Date(),
    };
  
    await this.mongodb.DriverLocation.findOneAndUpdate(
      { driverID },
      update,
      { upsert: true, new: true }
    );
  }
  

  async getDriverLocation(params: GetDriverLocationDTO): Promise<GetDriverLocationResponse> {
    const { id } = params;

    const driverLocation = await this.mongodb.DriverLocation.findOne({ driverID: id });

    if (!driverLocation) {
      throw APIError.notFound("Driver location not found.");
    }

    return {
      driverLocation: {
        driverID: driverLocation.driverID,
        location: driverLocation.location,
        last_update:  driverLocation.last_update,
      },
    };
  }
}
