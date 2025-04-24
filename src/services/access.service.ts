import { MongoClientDB } from "@/infra/db";
import {
  SignInDTO,
  SignInResponse,
  ForgotPasswordDTO,
  ChangePasswordDTO,
  ForgotPasswordResponse,
  ChangePasswordResponse,
  SignUpDriverDTO,
  SignUpDriverResponse,
  ValidateCodeDTO
} from "@/interfaces/access.interface";
import { APIError } from "encore.dev/api";
import bcrypt from "bcrypt";
import { CodeUtils } from "@/utils/code.utils";
import { generateToken, JWT_EXPIRES_IN } from "@/auth/jwt";
import { UserRolesEnum } from "@/interfaces/user-model.interface";

export class AccessService {
  constructor(private mongodb: MongoClientDB) {}

  async signUpDriver(payload: SignUpDriverDTO['body']): Promise<SignUpDriverResponse> {
    const { name, email, password, phone } = payload;

    const exists = await this.mongodb.User.findOne({ email });
    if (exists) throw APIError.alreadyExists('User already exists.');

    const code = CodeUtils.generateCode(4);

    const user = await this.mongodb.User.create({
      name,
      email,
      password, 
      role: UserRolesEnum.DRIVER,
      code
    });

    await this.mongodb.Driver.create({
      userID: user.id,
      phone
    });

    return {
      message: 'User has been created. Please verify the code sent to your email.'
    };
  }

  async signIn(payload: SignInDTO['body']): Promise<SignInResponse> {
    const { email, password } = payload;

    const user = await this.mongodb.User.findOne({ email });
    if (!user) throw APIError.unauthenticated('Email or password invalid.');

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw APIError.unauthenticated('Email or password invalid.');

    const jwtObject = generateToken({ userID: user.id });

    return {
      jwt: jwtObject,
      expires_in: JWT_EXPIRES_IN
    };
  }

  async forgotPassword(payload: ForgotPasswordDTO['body']): Promise<ForgotPasswordResponse> {
    const { email } = payload;

    const user = await this.mongodb.User.findOne({ email });
    if (!user) throw APIError.unauthenticated('User not found.');

    const code = CodeUtils.generateCode();

    await this.mongodb.User.updateOne({ email }, { $set: { code } });

    return {
      message: 'A code has been sent to your email address.'
    };
  }

  async changePassword(payload: ChangePasswordDTO['body']): Promise<ChangePasswordResponse> {
    const { code, password } = payload;

    const user = await this.mongodb.User.findOne({ code });
    if (!user) throw APIError.unauthenticated('Invalid or expired code.');

    await this.mongodb.User.updateOne(
      { code },
      { $set: { password }, $unset: { code: "" } } 
    );

    return {
      message: 'Password has been successfully changed.'
    };
  }

  async validateCode(payload: ValidateCodeDTO['body']): Promise<SignInResponse> {
    const { code } = payload;
  
    const user = await this.mongodb.User.findOne({ code });
    if (!user) throw APIError.unauthenticated('Invalid code.');
  
    await this.mongodb.User.updateOne(
      { code },
      { $unset: { code: "" } }
    );
  
    const jwtObject = generateToken({ userID: user.id });
    return { expires_in: JWT_EXPIRES_IN, jwt: jwtObject };
  }
  
}
