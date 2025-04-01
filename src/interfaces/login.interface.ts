import { IsEmail, MinLen } from "encore.dev/validate";

export interface PostRequest {
  body: {
    name: string & MinLen<3>,
    email: string & IsEmail;
  }
}

export interface PostResponse {
  message: string
}
