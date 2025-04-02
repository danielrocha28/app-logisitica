import { Middleware, APIError, ErrCode } from "encore.dev/api";
import { db } from "@/infra/database";
import bcrypt from "bcrypt";

export const authMiddleware: Middleware = async (req, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new APIError(ErrCode.InvalidArgument, "Usuário e senha são obrigatórios.");
  }

  const user = await db.collection("users").findOne({ username });

  if (!user || user.role !== "admin") {
    throw new APIError(ErrCode.PermissionDenied, "Acesso negado. Apenas administradores podem executar esta ação.");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new APIError(ErrCode.Unauthenticated, "Credenciais inválidas.");
  }

  return next(req);
};
