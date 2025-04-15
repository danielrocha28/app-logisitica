import { MongoClientDB } from "@/infra/db";
import { AssignRouteToDriverDTO, CreateDriverRouteResponse } from "@/interfaces/driver-route.interface";
import { APIError } from "encore.dev/api";
import { DriverRouteEnum } from "@/interfaces/driver-route-model.interface";

export class DriverRouteService {
  constructor(private mongodb: MongoClientDB) { }

  async assignRouteToDriver(payload: AssignRouteToDriverDTO['body']): Promise<CreateDriverRouteResponse> {
    const { driverID, routeID } = payload;

    const existingRouteForDriver = await this.mongodb.DriverRoute.findOne({
      driverID,
      status: DriverRouteEnum.IN_PROGRESS,
    });
    if (existingRouteForDriver) {
      throw APIError.failedPrecondition('Driver already has a route in progress');
    }

    const existingDriverForRoute = await this.mongodb.DriverRoute.findOne({
      routeID,
      status: DriverRouteEnum.IN_PROGRESS,
    });

    if (existingDriverForRoute) {
      throw APIError.failedPrecondition('Route is already assigned to another driver.');
    }

    const newDriverRoute = await this.mongodb.DriverRoute.create({
      driverID,
      routeID,
      status: DriverRouteEnum.IN_PROGRESS,
      date: new Date(),
    });

    return newDriverRoute.toPersistedObject();

  }
}