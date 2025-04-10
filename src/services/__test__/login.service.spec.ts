import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'bun:test';
import { mongodb_memory_server } from '@/stubs/db.stub'; // Correct path to the stub
import { LoginService } from '@/services/login.service';
import bcrypt from 'bcrypt';
import { JWT_EXPIRES_IN } from '@/auth/jwt';
import { MongoClientDB } from '@/db';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { UserRolesEnum } from '@/interfaces/user.interface';

describe('LoginService', () => {
  let service: LoginService;

  let mongoserver: MongoMemoryServer;
  let mongodb: MongoClientDB;

  beforeAll(async () => {
    mongoserver = await MongoMemoryServer.create();
    const mongoUri = mongoserver.getUri();
    
    mongodb = mongodb_memory_server(mongoUri);
    await mongodb.connect();
    
    await mongodb.User.create({
      name: 'admin',
      email: 'admin@tmlogistica.com',
      password: 'admin123',
      role: UserRolesEnum.ADMIN
    });
  });
  
  afterAll(async () => {
    await mongodb.disconnect();
  });

  const admin = {
    email: 'admin@tmlogistica.com',
    password: 'admin123',
  };

  beforeEach(() => {
    service = new LoginService(mongodb as unknown as MongoClientDB);
    (bcrypt.compare as any) = async () => true;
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