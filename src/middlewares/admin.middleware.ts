import { RedisCacheInit } from "@/infra/cache";
import { MongoClientDBInit } from "@/infra/db";
import { User } from "@/infra/db/schema/User";
import { UserRolesEnum } from "@/interfaces/user-model.interface";
import { APIError, middleware } from "encore.dev/api";
import * as auth from "~encore/auth";

const { mongodb } = await MongoClientDBInit();
const { redis } = await RedisCacheInit();

export const AdminMiddleware = middleware({ target: { auth: true } }, async (req, next) => {
    const response = await next(req);
    const { userID } = auth.getAuthData()!;

    const userKey = `user:${userID}`;
    const userCache = await redis.get<User>(userKey, ['role']);

    if (userCache && userCache.role && userCache.role !== UserRolesEnum.ADMIN) { throw APIError.unauthenticated('The user has not authentication enough to do this request.') }
    else {
        const user = await mongodb.User.findById(userID);
        if (!user?.$isEmpty || user.role !== UserRolesEnum.ADMIN) { throw APIError.unauthenticated('The user has not authentication enough to do this request.'); }
        await redis.set<User>(userKey, user.toPersistedObject());
    }
    return response
})