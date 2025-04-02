import { IsEmail, MinLen, IsEnum } from "encore.dev/validate";

export enum UserRole {
  ADMIN = "admin",
  USER = "user",
}

export interface PostRequest {
  body: {
    username: string & MinLen<3>;  
    password: string & MinLen<6>;  
    email: string & IsEmail;       
    role: UserRole;                
  };
}

export interface PostResponse {
  message: string;
  success: boolean;
}
