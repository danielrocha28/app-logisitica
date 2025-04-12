import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'bun:test';
import { mongodb_memory_server as mongodb } from '@/stubs/db.stub'; // Correct path to the stub
import { LoginService } from '@/services/login.service';
import bcrypt from 'bcrypt';
import { JWT_EXPIRES_IN } from '@/auth/jwt';
import { UserRolesEnum } from '@/interfaces/user-model.interface';

describe('LoginService', () => {
  let service: LoginService;

  const admin = {
    email: 'admin@tmlogistica.com',
    password: 'test123',
  };

  beforeAll(async () => {
    await mongodb.connect();

    // seed data
    await mongodb.User.create({
      ...admin,
      name: 'test',
      role: UserRolesEnum.ADMIN
    });
  });
  
  afterAll(async () => {
    await mongodb.disconnect();
  });

  beforeEach(() => {
    service = new LoginService(mongodb);
    (bcrypt.compare as any) = async () => true; // Correct password
  });

  it('should log in with valid credentials', async () => {
    const result = await service.signIn({
      email: admin.email,
      password: admin.password,
    });

    expect(result.jwt).not.toBeEmpty();
    expect(result.expires_in).toBe(JWT_EXPIRES_IN);
  });

  it('should throw an error if the user is not found', async () => {
    expect(
      service.signIn({ email: 'notfound@example.com', password: '123' })
    ).rejects.toThrow('Email or password invalid.');
  });

  it('should throw an error if the password is incorrect', async () => {
    (bcrypt.compare as any) = async () => false; // Incorrect password

    expect(
      service.signIn({
        email: admin.email,
        password: 'wrongPassword',
      })
    ).rejects.toThrow('Email or password invalid.');
  });
});