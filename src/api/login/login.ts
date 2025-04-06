import { api, APIError } from 'encore.dev/api';
import { SignInDTO, SignInResponse } from '@/interfaces/login.interface';
import { mongodb } from '@/db';
import bcrypt from 'bcrypt';
import { generateToken, JWT_EXPIRES_IN } from '@/auth/jwt';

if (!mongodb.isConnected) { await mongodb.connect(); }

export const signIn = api<SignInDTO, SignInResponse>(
  { expose: true, method: 'POST', path: '/login', auth: false },
  async ({ body }) => {
    const { email, password } = body;

    const user = await mongodb.User.findOne({ email });
    if (!user) throw APIError.unauthenticated('Email or password invalid.');

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw APIError.unauthenticated('Email or password invalid.');
    
    const jwtObject = generateToken({ userID: user._id.toString() })
    return { expires_in: JWT_EXPIRES_IN, jwt: jwtObject };
  }
);