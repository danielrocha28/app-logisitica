import { IsEmail, MinLen,  } from "encore.dev/validate";

export interface SignInDTO {
  body: {
    email: string & IsEmail,
    password: string & MinLen<6>
  }
}

export interface SignInResponse {
  jwt: string,
  expires_in: number
}