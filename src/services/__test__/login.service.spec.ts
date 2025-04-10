import { describe, it, expect, beforeEach } from 'bun:test';
import { mongodb } from '@/stubs/db.stub'; // Correct path to the stub
import { LoginService } from '@/services/login.service';
import bcrypt from 'bcrypt';
import { JWT_EXPIRES_IN } from '@/auth/jwt';
import { MongoClientDB } from '@/db';

describe('LoginService', () => {
  let service: LoginService;

  const fakeUser = {
    _id: 'user123',
    email: 'test@example.com',
    password: 'hashedPassword',
  };

  beforeEach(() => {
    // Mock for `User.findOne`
    mongodb.User.findOne.resolves(fakeUser);
    service = new LoginService(mongodb as unknown as MongoClientDB);

    // Mock bcrypt to verify passwords
    (bcrypt.compare as any) = async () => true;
  });

  it('should log in with valid credentials', async () => {
    const result = await service.signIn({
      email: fakeUser.email,
      password: 'anyPassword',
    });

    expect(result.jwt).not.toBeEmpty();
    expect(result.expires_in).toBe(JWT_EXPIRES_IN);
  });

  it('should throw an error if the user is not found', async () => {
    mongodb.User.findOne.resolves(null);

    expect(
      service.signIn({ email: 'notfound@example.com', password: '123' })
    ).rejects.toThrow('Email or password invalid.');
  });

  it('should throw an error if the password is incorrect', async () => {
    (bcrypt.compare as any) = async () => false; // Incorrect password

    expect(
      service.signIn({
        email: fakeUser.email,
        password: 'wrongPassword',
      })
    ).rejects.toThrow('Email or password invalid.');
  });
});