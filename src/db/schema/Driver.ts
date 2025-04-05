import { Schema, model } from 'mongoose';

const schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' }
});

export const MODEL_NAME = 'Driver';
export const DriverModel = model(MODEL_NAME, schema);
