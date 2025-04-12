import { Driver } from "@/infra/db/schema/Driver";
import { User } from "@/infra/db/schema/User";
import { DriverStatusEnum } from "@/interfaces/driver-model.interface";

// /driver/:id
export interface GetDriverDTO {
  id: string;
}

export interface GetDriverResponse {
  driver: Driver;
  user: User;
}

export interface GetDriversByStatusDTO {
  status: string;
}

export interface GetDriversByStatusResponse {
  drivers: Array<{
    user: User;
    driver: Driver;
  }>;
}