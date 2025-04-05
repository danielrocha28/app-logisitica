import { Schema, model } from 'mongoose';
import bcrypt from 'bcrypt';

const schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  avatar: String,
  password: { type: String, required: true },
});

schema.pre("save", async function (next) {
    const user = this;
  
    if (!user.isModified("password")) return next(); // só hash se a senha foi modificada
    try {
      const salt = await bcrypt.genSalt(13);
      user.password = await bcrypt.hash(user.password, salt);
      next();
    } catch (err) {
      next(err as Error);
    }
});

export const MODEL_NAME = 'User';
export const UserModel = model(MODEL_NAME, schema);
