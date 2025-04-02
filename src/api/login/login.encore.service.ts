import { db } from "@/infra/database";
import { PostRequest, PostResponse, UserRole } from "@/interfaces/login.interface";
import bcrypt from "bcrypt";
import { APIError, ErrCode } from "encore.dev/api";

export class LoginService {
  static async createUser(body: PostRequest): Promise<PostResponse> {
    const { username, password, email, role } = body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      username,
      password: hashedPassword,
      email,
      role: role || UserRole.USER,
    };

    const result = await db.collection("users").insertOne(newUser);

    if (!result.insertedId) {
      throw new APIError(ErrCode.Internal, "Erro ao adicionar o usuário.");
    }

    return { message: "Usuário adicionado com sucesso!", success: true };
  }
}
