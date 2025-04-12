import { mongodb } from "@/infra/db";
import { CreateDriverDTO, CreateUserDTO, CreateUserResponse, GetMetricsDTO, GetMetricsResponse } from "@/interfaces/dashboard.interface";
import { DashboardService } from "@/services/dashboard.service";
import { api } from "encore.dev/api";
import { info } from "encore.dev/log";
import * as auth from "~encore/auth";

if (!mongodb.isConnected) { await mongodb.connect(); }

const service = new DashboardService(mongodb);

export const getMetrics = api<GetMetricsDTO, GetMetricsResponse>(
    { expose: true, method: 'GET', path: '/dashboard/metrics', auth: true },
    async ({ }) => {
        const { userID } = auth.getAuthData()!; // A way to get the userID from authenticated request;
        info(`request made by ${userID}`);
        return (await service.getMetrics({}, userID));
    }    
);

export const createUserAdmin = api<CreateUserDTO, CreateUserResponse>(
    { expose: true, method: 'POST', path: '/dashboard/create-user-backoffice', auth: true },
    async ({ body }) => (await service.createUserAdmin(body))
);

export const createUserDriver = api<CreateDriverDTO, CreateUserResponse>( // TODO
    { expose: true, method: 'POST', path: '/dashboard/create-driver', auth: true },
    async ({ body }) => (await service.createUserDriver(body))
);