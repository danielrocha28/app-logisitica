import { api } from "encore.dev/api";
import { PostRequest, PostResponse } from "@/interfaces/login.interface";
import { mongodb } from "@/db";

if (!mongodb.isConnected) { await mongodb.connect(); } 

export const createUser = api<PostRequest, PostResponse>(
  { expose: true, method: 'POST', path: '/login' },
  async ({ body }) => {
    return { message: 'user has been found'  }
  }
)