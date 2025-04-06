import { mongodb } from "@/db";
import { CreateUserDTO, CreateUserResponse, GetMetricsDTO, GetMetricsResponse } from "@/interfaces/dashboard.interface";
import { UserRolesEnum } from "@/interfaces/user.interface";
import { api, APIError } from "encore.dev/api";
import { info } from "encore.dev/log";
import * as auth from "~encore/auth"; 

if (!mongodb.isConnected) { await mongodb.connect(); }

export const getMetrics = api<GetMetricsDTO, GetMetricsResponse>(
    { expose: true, method: 'GET', path: '/dashboard/metrics', auth: true },
    async ({ }) => {
        const { userID } = auth.getAuthData()!; // A way to get the userID from authenticated request;

        info(`request made by ${userID}`);
        return {
            routes: []
        };
    },
    
);

export const createUser = api<CreateUserDTO, CreateUserResponse>(
    { expose: true, method: 'POST', path: '/dashboard/create-user', auth: true },
    async ({ body }) => {
      const { email, name } = body;

      const userAlreadyExist = await mongodb.User.findOne({ email });
      if (userAlreadyExist) throw APIError.alreadyExists('Email is already registered.');

      await mongodb.User.insertOne({ email, name, role: UserRolesEnum.ADMIN, password: 'user1234' });
      return { message: 'new user has been created'  }
    }
);