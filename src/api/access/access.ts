import { api } from 'encore.dev/api';
import {  SignUpDriverDTO, 
  SignUpDriverResponse, 
  SignInDTO, 
  SignInResponse, 
  ForgotPasswordDTO, 
  ForgotPasswordResponse, 
  ChangePasswordDTO, 
  ChangePasswordResponse 
} from '@/interfaces/access.interface';
import { MongoClientDBInit } from '@/infra/db';
import { AccessService } from '@/services/access.service';

const { mongodb } = await MongoClientDBInit();
const service = new AccessService(mongodb);

export const signUpDriver = api<SignUpDriverDTO, SignUpDriverResponse>(
  { expose: true, method: 'POST', path: '/register', auth: false },
  async ({ body }) => (await service.signUpDriver(body))
);

export const signIn = api<SignInDTO, SignInResponse>(
  { expose: true, method: 'POST', path: '/login', auth: false },
  async ({ body }) => (await service.signIn(body))
);

export const forgotPassword = api<ForgotPasswordDTO, ForgotPasswordResponse>(
  { expose: true, method: 'POST', path: '/login/forgot-password', auth: false },
  async ({ body }) => (await service.forgotPassword(body))
);

export const changePassword = api<ChangePasswordDTO, ChangePasswordResponse>(
  { expose: true, method: 'POST', path: '/login/change-password', auth: false },
  async ({ body }) => (await service.changePassword(body))
);
