import { Service } from "encore.dev/service";
import { api } from "encore.dev/api";
import { LoginService } from "./login.encore.service";
import { PostRequest, PostResponse } from "@/interfaces/login.interface";
import { authMiddleware } from "@/middleware/login.middleware";

export default new Service("login");

export const createUser = api<PostRequest, PostResponse>(
  { expose: true, method: "POST", path: "/login", middleware: [authMiddleware] },
  async ({ body }) => {
    return await LoginService.createUser(body);
  }
);
