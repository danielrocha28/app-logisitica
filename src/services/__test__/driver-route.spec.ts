import { describe, it, expect, beforeAll, afterAll } from 'bun:test';
import { mongodb_memory_server as mongodb } from '@/stubs/db.stub';
import { DriverRouteService } from '@/services/driver-route.service';
import { UserRolesEnum } from '@/interfaces/user-model.interface';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { DriverRouteEnum } from '@/interfaces/driver-route-model.interface';

describe('DriverRouteService', () => {
  let service: DriverRouteService;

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

    service = new DriverRouteService(mongodb);
  });

  afterAll(async () => {
    await mongodb.disconnect();
  });

  it('should assign a route to a driver without any in-progress route', async () => {

    const result = await service.assignRouteToDriver({
      driverID: driver.id,
      routeID: route.id,
    });

    expect(result).toBeDefined();
    expect(result.driverID).toBe(driver.id);
    expect(result.routeID).toBe(route.id);
    expect(result.status).toBe(DriverRouteEnum.IN_PROGRESS);
  });

  it('should throw if driver already has an in-progress route', async () => {
    const newRoute = await mongodb.Route.create({ shipment: 'NEW_SHIP_123' });

    const promise = service.assignRouteToDriver({
      driverID: driver.id,
      routeID: newRoute.id,
    });

    expect(promise).rejects.toThrow('Driver already has a route in progress');
  });

  it('should throw if a route is already assigned to another driver', async () => {

    const sharedRoute = await mongodb.Route.create({
      shipment: 'SAME_ROUTE_001'
    });

    await service.assignRouteToDriver({
      driverID: '5e374761432ecb0107c506ea',
      routeID: sharedRoute.id
    });

    const promise = service.assignRouteToDriver({
      driverID: '5e374761432ecb0107c506eb',
      routeID: sharedRoute.id
    });

    expect(promise).rejects.toThrow('Route is already assigned to another driver.');
  });
});
