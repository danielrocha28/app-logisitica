import { User } from "@/infra/db/schema/User"
import { IsEmail, MinLen } from "encore.dev/validate"

export interface GetMetricsDTO {
}

export interface GetMetricsResponse {
  routes: string[]
}

export interface CreateUserDTO {
  body: {
    name: string & MinLen<3>,
    email: string & IsEmail,
  }
}

export interface CreateDriverDTO {
  body: CreateUserDTO["body"] & {
    phone: string & MinLen<10>
  };
}

export interface CreateUserResponse {
  message: string,
  user: Omit<User, 'password'>
}
//todo insert get