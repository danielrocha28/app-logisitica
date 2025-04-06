import { MongoClientWithModels } from "@/db";
import { SignInDTO, SignInResponse } from "@/interfaces/login.interface";
import { APIError } from "encore.dev/api";
import bcrypt from 'bcrypt';
import { generateToken, JWT_EXPIRES_IN } from "@/auth/jwt";
;
export class LoginService {
    public mongodb: MongoClientWithModels;
    
    constructor(mongodb: MongoClientWithModels) {
        this.mongodb = mongodb;
    }

    async signIn(payload: SignInDTO['body']): Promise<SignInResponse> {
        const { email, password } = payload;

        const user = await this.mongodb.User.findOne({ email });
        if (!user) throw APIError.unauthenticated('Email or password invalid.');

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) throw APIError.unauthenticated('Email or password invalid.');
        
        const jwtObject = generateToken({ userID: user._id.toString() })
        return { expires_in: JWT_EXPIRES_IN, jwt: jwtObject };
    }
}