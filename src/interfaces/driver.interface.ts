import { Driver } from "@/infra/db/schema/Driver";
import { User } from "@/infra/db/schema/User";
import { DriverStatusEnum } from "./driver-model.interface";

// endpoint /driver/:id
export interface GetDriverDTO {
  id: string;
}

export interface GetDriverResponse {
  driver: Driver;
  user: User;
}

// endpoint /drivers/:status
export interface GetDriversByStatusDTO {
  status: string;
}

export interface GetDriversByStatusResponse {
  drivers: Array<{
    user: User;
    driver: Driver;
  }>;
}

// endpoint /driver/:id/:status

export interface UpdateDriverStatusDTO extends GetDriverDTO {
  status: string
}

export interface UpdateDriverStatusResponse {
  message: string
}