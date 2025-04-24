import { IsEmail, Min, MinLen,  } from "encore.dev/validate";

export interface SignUpDriverDTO {
  body: {
    name: string,
    email: string & IsEmail,
    password: string & MinLen<6>
    phone: string & MinLen<10>
  }
}

export interface SignUpDriverResponse {
  message: string
}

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

export interface ForgotPasswordDTO {
  body: {email: string & IsEmail}
}

export interface ForgotPasswordResponse {
  message: string
}

export interface ChangePasswordDTO {
  body: { code: string; 
    password: string & MinLen<6>;
}}

export interface ChangePasswordResponse {
  message: string
}

export interface ValidateCodeDTO {
  body: { 
    code: string; 
}}