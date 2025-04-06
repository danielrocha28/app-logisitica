import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;
if (!JWT_SECRET) throw new Error('variable JWT_SECRET is missing.');

const SEVEN_DAYS_IN_S = 7 * 24 * 60 * 60;
export const JWT_EXPIRES_IN = SEVEN_DAYS_IN_S;

export interface JWTObject {
    userID: string
}

export function generateToken(userJWT: JWTObject): string {
    return jwt.sign(userJWT, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
}

export function verifyToken(token: string): JWTObject {
    try {
        const payload = jwt.verify(token, JWT_SECRET) as JWTObject;
        return payload;
    } catch (error) {
        throw new Error("Invalid or expired token.");
    }
}
