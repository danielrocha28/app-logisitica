import { api } from "encore.dev/api";
import { db } from "@/db";
import { PostRequest, PostResponse } from "@/interfaces/login.interface";

export const createUser = api<PostRequest, PostResponse>(
  { expose: true, method: 'POST', path: '/login' },
  async ({ body }) => {
    const user = await db.collection('User').findOne({});
    if (!user) { return { message: 'user not found' }}
    return { message: 'user has been found'  }
  }
)