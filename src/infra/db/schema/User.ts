import { Document, Schema, model } from 'mongoose';
import bcrypt from 'bcrypt';
import { UserRolesEnum } from '@/interfaces/user-model.interface';
import { toPersistedObject } from '@/utils/mongo.utils';

export interface User {
  id: string;
  name: string,
  email: string,
  avatar?: string | null,
  password: string,
  role: UserRolesEnum
}

export interface UserSchema extends Omit<User, 'id'>, Document {
  toPersistedObject(): User;
}

const schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  avatar: String,
  password: { type: String, required: true },
  role: { type: String, enum: Object.values(UserRolesEnum), required: true }
});

schema.pre("save", async function (next) {
    const user = this;
    if (!user.isModified("password")) return next();
    try {
      const salt = await bcrypt.genSalt(13);
      user.password = await bcrypt.hash(user.password, salt);
      next();
    } catch (err) {
      next(err as Error);
    }
});

schema.methods.toPersistedObject = function(this: UserSchema) { return toPersistedObject(this); }

export const MODEL_NAME = 'User';
export const UserModel = model<UserSchema>(MODEL_NAME, schema);
