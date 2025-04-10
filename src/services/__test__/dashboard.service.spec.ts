import { describe, it, expect, beforeEach } from 'bun:test';
import { DashboardService } from '@/services/dashboard.service';
import { mongodb } from '@/stubs/db.stub';
import { UserRolesEnum } from '@/interfaces/user.interface';
import { MongoClientDB } from '@/db';

describe('DashboardService', () => {
  let service: DashboardService;

  const fakeUser = {
    id: 'user123',
    email: 'test@example.com',
    name: 'Test User',
    role: UserRolesEnum.ADMIN,
  };

  beforeEach(() => {
    service = new DashboardService(mongodb as unknown as MongoClientDB);
  });

  it('should create a new admin user', async () => {
    const createUserDTO = {
      email: 'newadmin@example.com',
      name: 'New Admin User',
    };

    mongodb.User.findOne.resolves(null);

    const insertOneStub = mongodb.User.insertOne.resolves({
      id: 'user123',
      email: createUserDTO.email,
      name: createUserDTO.name,
      role: UserRolesEnum.ADMIN,
    });

    const result = await service.createUserAdmin(createUserDTO);

    expect(result.message).toBe('New user has been created.');
    expect(result.user).toEqual(expect.objectContaining(createUserDTO));

    expect(insertOneStub.calledOnce).toBeTruthy();
  });

  it('should throw an error if the email already exists (createUserAdmin)', async () => {
    const createUserDTO = {
      email: 'newadmin@example.com',
      name: 'New Admin User',
    };

    mongodb.User.findOne.resolves(fakeUser);

    expect(service.createUserAdmin(createUserDTO)).rejects.toThrow(
      'Email is already registered.'
    );
  });

  it('should create a new driver user', async () => {
    const createUserDTO = {
      email: 'newdriver@example.com',
      name: 'New Driver User',
    };

    mongodb.User.findOne.resolves(null);
    mongodb.User.insertOne.resolves({
      id: 'driver123',
      email: createUserDTO.email,
      name: createUserDTO.name,
      role: UserRolesEnum.DRIVER,
    });

    const insertDriverStub = mongodb.Driver.insertOne.resolves({ userID: 'driver123' });
    const result = await service.createUserDriver(createUserDTO);

    expect(result.message).toBe('New driver has been created.');
    expect(result.user).toEqual(expect.objectContaining(createUserDTO));

    expect(insertDriverStub.calledOnce).toBeTruthy();
  });

  it('should throw an error if the email already exists (createUserDriver)', async () => {
    const createUserDTO = {
      email: 'newdriver@example.com',
      name: 'New Driver User',
    };

    mongodb.User.findOne.resolves(fakeUser);

    expect(service.createUserDriver(createUserDTO)).rejects.toThrow(
      'Email is already registered.'
    );
  });

});
