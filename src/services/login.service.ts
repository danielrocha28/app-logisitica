import { MongoClientDB } from "@/infra/db";
import {SignInDTO, 
  SignInResponse, 
  ForgotPasswordDTO, 
  ChangePasswordDTO, 
  ForgotPasswordResponse, 
  ChangePasswordResponse,
} from "@/interfaces/login.interface";
import { APIError } from "encore.dev/api";
import bcrypt from 'bcrypt';
import { generateToken, JWT_EXPIRES_IN } from "@/auth/jwt";

export class LoginService {
  constructor(private mongodb: MongoClientDB) {}

  async signIn(payload: SignInDTO['body']): Promise<SignInResponse> {
    const { email, password } = payload;

    const user = await this.mongodb.User.findOne({ email });
    if (!user) throw APIError.unauthenticated('Email or password invalid.');

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw APIError.unauthenticated('Email or password invalid.');
    
    const jwtObject = generateToken({ userID: user.id });
    return { expires_in: JWT_EXPIRES_IN, jwt: jwtObject };
  }

  async forgotPassword(payload: ForgotPasswordDTO['body']): Promise<ForgotPasswordResponse> {
    const { email } = payload;
  
    const user = await this.mongodb.User.findOne({ email });
    if (!user) throw APIError.unauthenticated('User not found.');
  
    const code = Math.floor(100000 + Math.random() * 900000).toString();
  
    await this.mongodb.User.updateOne({ email }, { $set: { code } });

    return {
      message: 'A code has been sent to your email address.'
    }
  };

  async changePassword(payload: ChangePasswordDTO['body']): Promise<ChangePasswordResponse> {
    const { code, password } = payload;

    const user = await this.mongodb.User.findOne({ code });
    if (!user) throw APIError.unauthenticated('Invalid or expired code.');

    await this.mongodb.User.updateOne({ code }, { $set: { password }, $unset: { code: "" }});

    return {
      message: 'Password has been successfully changed.'
    };
  }
}
