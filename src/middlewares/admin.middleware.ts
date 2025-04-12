import { redis } from "@/infra/cache";
import { mongodb } from "@/infra/db";
import { User } from "@/infra/db/schema/User";
import { UserRolesEnum } from "@/interfaces/user-model.interface";
import { APIError, middleware } from "encore.dev/api";
import * as auth from "~encore/auth";

if (!redis.isConnected) { await redis.connect(); }
if (!mongodb.isConnected) { await mongodb.connect(); }

export const AdminMiddleware = middleware({ target: { auth: true } }, async (req, next) => {
    const response = await next(req);
    const { userID } = auth.getAuthData()!;

    const userKey = `user:${userID}`;
    const userCache = await redis.get<User>(userKey, ['role']);

    if (userCache && userCache.role && userCache.role !== UserRolesEnum.ADMIN) { throw APIError.unauthenticated('The user has not authentication enough to do this request.') }
    else {
        const user = await mongodb.User.findById(userID);
        if (!user?.$isEmpty || user.role !== UserRolesEnum.ADMIN) { throw APIError.unauthenticated('The user has not authentication enough to do this request.'); }
        await redis.set<Omit<User, 'id'>>(userKey, user.toObject());
    }
    return response
})