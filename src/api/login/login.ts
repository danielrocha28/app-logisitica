import { api } from 'encore.dev/api';
import { SignInDTO, SignInResponse } from '@/interfaces/login.interface';
import { mongodb } from '@/infra/db';
import { LoginService } from '@/services/login.service';

if (!mongodb.isConnected) { await mongodb.connect(); }

const service = new LoginService(mongodb);

export const signIn = api<SignInDTO, SignInResponse>(
  { expose: true, method: 'POST', path: '/login', auth: false },
  async ({ body }) => (await service.signIn(body))
);