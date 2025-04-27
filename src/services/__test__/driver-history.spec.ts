import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'bun:test';
import { DriverHistoryService } from '@/services/driver-history.service';
import { UserRolesEnum } from '@/interfaces/user-model.interface';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { Driver } from '@/infra/db/schema/Driver';
import { User } from '@/infra/db/schema/User';
import { createMongoMemoryDBInstance } from '@/stubs/db.stub';

const { mongodb } = await createMongoMemoryDBInstance();

describe('DriverHistoryService', () => {
  let service: DriverHistoryService;

  const admin = {
    email: 'admin@example.com',
    password: 'secure123',
    name: 'Test Admin',
    role: UserRolesEnum.ADMIN
  };

  const user = {
    email: 'driver@example.com',
    password: 'secure123',
    name: 'Test Driver',
    role: UserRolesEnum.DRIVER
  };

  let driverData: Driver = {
    phone: '+551199999999'
  } as Driver;

  let adminData: User; 

  beforeAll(async () => {
    await mongodb.connect();

    const adminUser = await mongodb.User.create(admin);

    const createdUser = await mongodb.User.create(user); 
    const driver = await mongodb.Driver.create({
      ...driverData,
      userID: createdUser.id
    });

    driverData = driver.toPersistedObject();
    adminData = adminUser.toPersistedObject();
  });

  afterAll(async () => {
    await mongodb.disconnect();

  });

  beforeEach(() => {
    service = new DriverHistoryService(mongodb);
  });

  it('should update the driver status', async () => {
    const result = await service.updateDriverHistory({ driverID: driverData.id, history: { old: { status: DriverStatusEnum.PENDING }, new: { status: DriverStatusEnum.ACTIVE } }, operatorID: adminData.id });
    expect(result.message).toBe('The driver history has been recorded.');
  });
});
