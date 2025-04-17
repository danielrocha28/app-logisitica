import { MongoClientDB } from "@/infra/db";
import { AssignRideDTO, CreateRideResponse } from "@/interfaces/ride.interface";
import { APIError } from "encore.dev/api";
import { RideEnum } from "@/interfaces/ride-model.interface";

export class RideService {
  constructor(private mongodb: MongoClientDB) { }

  async assignRouteToRide(payload: AssignRideDTO['body']): Promise<CreateRideResponse> {
    const { driverID, routeID } = payload;

    const existingRouteForRide = await this.mongodb.Ride.findOne({
      driverID,
      status: RideEnum.IN_PROGRESS,
    });
    if (existingRouteForRide) {
      throw APIError.failedPrecondition('Ride already has a route in progress');
    }

    const existingRideForRoute = await this.mongodb.Ride.findOne({
      routeID,
      status: RideEnum.IN_PROGRESS,
    });

    if (existingRideForRoute) {
      throw APIError.failedPrecondition('Route is already assigned to another Ride.');
    }

    const newRide = await this.mongodb.Ride.create({
      driverID,
      routeID,
      status: RideEnum.IN_PROGRESS,
      date: new Date(),
    });

    return newRide.toPersistedObject();

  }
}