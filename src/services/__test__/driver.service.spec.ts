import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'bun:test';
import { mongodb_memory_server as mongodb } from '@/stubs/db.stub';
import { DriverService } from '@/services/driver.service';
import { UserRolesEnum } from '@/interfaces/user-model.interface';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { Driver } from '@/infra/db/schema/Driver';

describe('DriverService', () => {
  let service: DriverService;

  const user = {
    email: 'driver@example.com',
    password: 'secure123',
    name: 'Test Driver',
    role: UserRolesEnum.DRIVER
  };

  let driverData: Driver = {
    phone: '+551199999999'
  } as Driver;

  beforeAll(async () => {
    await mongodb.connect();

    const createdUser = await mongodb.User.create(user); 
    const driver = await mongodb.Driver.create({
      ...driverData,
      userID: createdUser.id
    });

    driverData = driver.toPersistedObject();
  });

  afterAll(async () => {
    await mongodb.disconnect();
  });

  beforeEach(() => {
    service = new DriverService(mongodb);
  });

  it('should return driver and user data when driver exists', async () => {
    const result = await service.getDriver({ id: driverData.id });

    expect(result.driver).toBeDefined();
    expect(result.user).toBeDefined();
    expect(result.user.email).toBe(user.email);
    expect(result.driver.status).toBe(driverData.status);
  });

  it('should throw not found error if driver does not exist', async () => {
    const nonExistentID = '609e125de123456789012345';

    expect(service.getDriver({ id: nonExistentID }))
      .rejects
      .toThrow('Driver not found.');
  });

  it('should return drivers by status', async () => {
    const result = await service.getDriversByStatus({
      status: DriverStatusEnum.PENDING
    });

    expect(result.drivers).toBeInstanceOf(Array);
    expect(result.drivers.length).toBeGreaterThan(0);
    expect(result.drivers[0].driver.status).toBe(DriverStatusEnum.PENDING);
    expect(result.drivers[0].user.email).toBe(user.email);
  });

  it('should return empty array if no drivers match status', async () => {
    const result = await service.getDriversByStatus({
      status: DriverStatusEnum.ACTIVE
    });

    expect(result.drivers).toEqual([]);
  });

  it('should update the driver status', async () => {
    const result = await service.updateStatus({ id: driverData.id, status: DriverStatusEnum.ACTIVE });
    expect(result.history).not.toBeEmptyObject();
    expect(result.history.new).not.toBeEmptyObject();
    expect(result.history.old).not.toBeEmptyObject();

    const query = await service.getDriversByStatus({
      status: DriverStatusEnum.ACTIVE
    });

    expect(query.drivers).not.toEqual([]);
  })
});
