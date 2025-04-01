import { IsEmail, MinLen } from "encore.dev/validate";

export interface GetRequest {
}

export interface GetResponse {
  routes: string[]
}
