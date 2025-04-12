import { MongoClientDB } from "@/infra/db";
import { User } from "@/infra/db/schema/User";
import { CreateDriverDTO, CreateUserDTO, CreateUserResponse, GetMetricsDTO, GetMetricsResponse } from "@/interfaces/dashboard.interface";
import { DEFAULT_USER_PASSWORD, UserRolesEnum } from "@/interfaces/user-model.interface";

import { APIError } from "encore.dev/api";

export class DashboardService {
  public mongodb: MongoClientDB;

  constructor(mongodb: MongoClientDB) {
    this.mongodb = mongodb;
  }

  async getMetrics(payload: GetMetricsDTO, userID: string): Promise<GetMetricsResponse> {
    return { routes: [] };
  }

  private async createUser(
    payload: CreateUserDTO["body"] & { role: UserRolesEnum }
  ): Promise<Omit<User, "password">> {
    const { email, name, role } = payload;

    const userAlreadyExist = await this.mongodb.User.findOne({ email });
    if (userAlreadyExist) {
      throw APIError.alreadyExists("Email is already registered.");
    }

    const user = await this.mongodb.User.insertOne({
      email,
      name,
      role,
      password: DEFAULT_USER_PASSWORD,
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as UserRolesEnum,
    };
  }

  async createUserAdmin(payload: CreateUserDTO["body"]): Promise<CreateUserResponse> {
    const user = await this.createUser({ ...payload, role: UserRolesEnum.ADMIN });
    return { message: "New user has been created.", user };
  }

  async createUserDriver(payload: CreateDriverDTO["body"]): Promise<CreateUserResponse> {
    const user = await this.createUser({ ...payload, role: UserRolesEnum.DRIVER });

    await this.mongodb.Driver.insertOne({
      userID: user.id,
      phone: payload.phone,
    });

    return { message: "New driver has been created.", user };
  }
}
