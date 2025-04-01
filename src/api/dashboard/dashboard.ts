import { GetRequest, GetResponse } from "@/interfaces/dashboard.interface";
import { api } from "encore.dev/api";

export const getMetrics = api<GetRequest, GetResponse>(
    { expose: false, method: 'GET', path: '/dashboard/metrics' },
    async ({}) => {
        return {
            routes: []
        };
    }
);