import { MongoClientWithModels, mongodb } from "@/db";
import { User } from "@/db/schema/User";
import { CreateUserDTO, CreateUserResponse, GetMetricsDTO, GetMetricsResponse } from "@/interfaces/dashboard.interface";
import { DEFAULT_USER_PASSWORD, UserRolesEnum } from "@/interfaces/user.interface";
import { APIError } from "encore.dev/api";

export class DashboardService {
    public mongodb: MongoClientWithModels;
    
    constructor(mongodb: MongoClientWithModels) {
        this.mongodb = mongodb;
    }

    async getMetrics(payload: GetMetricsDTO, userID: string): Promise<GetMetricsResponse> {
        return { routes: [] };
    }

    private async createUser(payload: CreateUserDTO['body'] & { role: UserRolesEnum }): Promise<Omit<User, 'password'>> {
        const { email, name, role } = payload;
        const userAlreadyExist = await this.mongodb.User.findOne({ email });
        if (userAlreadyExist) throw APIError.alreadyExists('Email is already registered.');

        const user = await this.mongodb.User.insertOne({ email, name, role, password: DEFAULT_USER_PASSWORD });
        return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role as UserRolesEnum
        };
    }

    async createUserAdmin(payload: CreateUserDTO['body']): Promise<CreateUserResponse> {
        const user = await this.createUser({ ...payload, role: UserRolesEnum.ADMIN });
        return { message: 'new user has been created', user  };
    }

    async createUserDriver(payload: CreateUserDTO['body']): Promise<CreateUserResponse> {
        const user = await this.createUser({ ...payload, role: UserRolesEnum.DRIVER});
        this.mongodb.Driver.insertOne({ userID: user.id }); // TODO: added other information about the driver: status, telephone number
        return { message: 'new driver has been created', user  };
    }
}