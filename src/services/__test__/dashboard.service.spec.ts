import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'bun:test';
import { DashboardService } from '@/services/dashboard.service';
import { mongodb_memory_server as mongodb } from '@/stubs/db.stub';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeAll(async () => {
    await mongodb.connect();
  });
  
  afterAll(async () => {
    await mongodb.disconnect();
  });

  beforeEach(() => {
    service = new DashboardService(mongodb);
  });

  it('should create a new admin user', async () => {
    const createUserDTO = {
      email: 'newadmin@example.com',
      name: 'New Admin User',
    };

    const result = await service.createUserAdmin(createUserDTO);

    expect(result.message).toBe('New user has been created.');
    expect(result.user).toEqual(expect.objectContaining(createUserDTO));
  });

  it('should throw an error if the email already exists (createUserAdmin)', async () => {
    const createUserDTO = {
      email: 'newadmin@example.com',
      name: 'New Admin User',
    };

    expect(service.createUserAdmin(createUserDTO)).rejects.toThrow(
      'Email is already registered.'
    );
  });

  it('should create a new driver user', async () => {
    const createUserDTO = {
      email: 'newdriver@example.com',
      name: 'New Driver User',
      phone: '+551199999999'
    };
    const result = await service.createUserDriver(createUserDTO);

    expect(result.message).toBe('New driver has been created.');
    expect(result.user).toEqual(expect.objectContaining({ email: createUserDTO.email, name: createUserDTO.name }));

  });

  it('should throw an error if the email already exists (createUserDriver)', async () => {
    const createUserDTO = {
      email: 'newdriver@example.com',
      name: 'New Driver User',
      phone: '+551199999999'
    };

    expect(service.createUserDriver(createUserDTO)).rejects.toThrow(
      'Email is already registered.'
    );
  });

});
