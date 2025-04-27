import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'bun:test';
import { AccessService } from '@/services/access.service';
import bcrypt from 'bcrypt';
import { JWT_EXPIRES_IN } from '@/auth/jwt';
import { UserRolesEnum } from '@/interfaces/user-model.interface';
import { createMongoMemoryDBInstance } from '@/stubs/db.stub';

const { mongodb } = await createMongoMemoryDBInstance();

describe('AccessService', () => {
  let service: AccessService;

  const admin = {
    email: 'admin@tmlogistica.com',
    password: 'test123',
  };

  beforeAll(async () => {
    await mongodb.connect();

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
    service = new AccessService(mongodb);
    (bcrypt.compare as any) = async () => true; // senha correta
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
    (bcrypt.compare as any) = async () => false; // senha incorreta

    expect(
      service.signIn({
        email: admin.email,
        password: 'wrongPassword',
      })
    ).rejects.toThrow('Email or password invalid.');
  });

  it('should generate a code and associate it with the correct user', async () => {
    const forgotPayload = { email: admin.email };

    const forgot = await service.forgotPassword(forgotPayload);

    const user = await mongodb.User.findOne({ email: admin.email });

    expect(forgot.message).toBe('A code has been sent to your email address.');
    expect(user?.code).toBeDefined();
    expect(user?.email).toBe(admin.email);
  });

  it('should change the user password and allow login with new password', async () => {
    const user = await mongodb.User.findOne({ email: admin.email });

    const newPassword = 'newpass123';
    const code = user?.code;

    if (!code) throw new Error('Code not found for user');

    await service.changePassword({ code, password: newPassword });

    (bcrypt.compare as any) = async (plain: string, hashed: string) => {
      return plain === newPassword;
    };

    const result = await service.signIn({
      email: admin.email,
      password: newPassword,
    });

    expect(result.jwt).not.toBeEmpty();
  });

  it('should remove the code after changing the password', async () => {
    const user = await mongodb.User.findOne({ email: admin.email });
    expect(user?.code).toBeUndefined();
  });

  it('should sign up a new user and store a verification code', async () => {
    const payload = {
      name: 'New User',
      email: 'newuser@example.com',
      password: 'securePass',
      phone: '11999999999' 
    };

    const response = await service.signUpDriver(payload);
    const createdUser = await mongodb.User.findOne({ email: payload.email });

    expect(response.message).toBe('User has been created. Please verify the code sent to your email.');
    expect(createdUser).toBeDefined();
    expect(createdUser?.code).toBeDefined();
    expect(createdUser?.password).not.toBe(payload.password);
  });

  it('should throw error when signing up with an existing email', async () => {
    const payload = {
      name: 'New User',
      email: 'newuser@example.com',
      password: 'securePass',
      phone: '11999999999' 
    };

    expect(service.signUpDriver(payload)).rejects.toThrow('User already exists.');
  });
});
