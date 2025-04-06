import { MongoClientWithModels } from "@/db";
import { CreateUserDTO, CreateUserResponse, GetMetricsDTO, GetMetricsResponse } from "@/interfaces/dashboard.interface";
import { UserRolesEnum } from "@/interfaces/user.interface";
import { APIError } from "encore.dev/api";

export class DashboardService {
    public mongodb: MongoClientWithModels;
    
    constructor(mongodb: MongoClientWithModels) {
        this.mongodb = mongodb;
    }

    async getMetrics(payload: GetMetricsDTO, userID: string): Promise<GetMetricsResponse> {
        return {
            routes: []
        };
    }

    async createUser(payload: CreateUserDTO['body']): Promise<CreateUserResponse> {
        const { email, name } = payload;
        const userAlreadyExist = await this.mongodb.User.findOne({ email });
        if (userAlreadyExist) throw APIError.alreadyExists('Email is already registered.');

        await this.mongodb.User.insertOne({ email, name, role: UserRolesEnum.ADMIN, password: 'user1234' });
        return { message: 'new user has been created'  }
    }
}