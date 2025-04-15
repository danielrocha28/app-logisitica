import { Driver } from "@/infra/db/schema/Driver";
import { User } from "@/infra/db/schema/User";

// endpoint /driver/:id
export interface GetDriverDTO {
  id: string;
}

export interface GetDriverResponse {
  driver: Driver;
  user: User;
}

// endpoint /driver/:status
export interface GetDriversByStatusDTO {
  status: string;
}

export interface GetDriversByStatusResponse {
  drivers: Array<{
    user: User;
    driver: Driver;
  }>;
}