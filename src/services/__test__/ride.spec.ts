import { describe, it, expect, beforeAll, afterAll } from 'bun:test';
import { RideService } from '@/services/ride.service';
import { UserRolesEnum } from '@/interfaces/user-model.interface';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { RideEnum } from '@/interfaces/ride-model.interface';
import { createMongoMemoryDBInstance } from '@/stubs/db.stub';

const { mongodb } = await createMongoMemoryDBInstance();

describe('RideService', () => {
  let service: RideService;

  let driver: any;
  let route: any;

  beforeAll(async () => {
    await mongodb.connect();

    const user = await mongodb.User.create({
      name: 'Driver Test',
      email: 'driver@test.com',
      password: '123456',
      role: UserRolesEnum.DRIVER
    });

    driver = await mongodb.Driver.create({
      userID: user.id,
      phone: '+551198888888',
      status: DriverStatusEnum.PENDING
    });

    route = await mongodb.Route.create({
      shipment: 'SHIP001'
    });

    service = new RideService(mongodb);
  });

  afterAll(async () => {
    await mongodb.disconnect();

  });

  it('should assign a route to a Ride without any in-progress route', async () => {

    const result = await service.assignRouteToRide({
      driverID: driver.id,
      routeID: route.id,
    });

    expect(result).toBeDefined();
    expect(result.driverID).toBe(driver.id);
    expect(result.routeID).toBe(route.id);
    expect(result.status).toBe(RideEnum.IN_PROGRESS);
  });

  it('should throw if Ride already has an in-progress route', async () => {
    const newRoute = await mongodb.Route.create({ shipment: 'NEW_SHIP_123' });

    const promise = service.assignRouteToRide({
      driverID: driver.id,
      routeID: newRoute.id,
    });

    expect(promise).rejects.toThrow('Ride already has a route in progress');
  });

  it('should throw if a route is already assigned to another Ride', async () => {

    const sharedRoute = await mongodb.Route.create({
      shipment: 'SAME_ROUTE_001'
    });

    await service.assignRouteToRide({
      driverID: '5e374761432ecb0107c506ea',
      routeID: sharedRoute.id
    });

    const promise = service.assignRouteToRide({
      driverID: '5e374761432ecb0107c506eb',
      routeID: sharedRoute.id
    });

    expect(promise).rejects.toThrow('Route is already assigned to another Ride.');
  });
});
