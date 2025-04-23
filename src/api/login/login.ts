import { api } from 'encore.dev/api';
import { SignInDTO, SignInResponse, ForgotPasswordDTO, ForgotPasswordResponse, ChangePasswordDTO, ChangePasswordResponse } from '@/interfaces/login.interface';
import { mongodb } from '@/infra/db';
import { LoginService } from '@/services/login.service';

if (!mongodb.isConnected) { await mongodb.connect(); }

const service = new LoginService(mongodb);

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
