import { Document, Schema, Types, model } from 'mongoose';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { UserSchema } from './User';
import { toPersistedObject } from '@/utils/mongo.utils';

export interface Driver {
  id: string;
  userID: string;
  phone: string;
  status: DriverStatusEnum;
}

export interface DriverSchema extends Omit<Driver, 'id'>, Document {
  toPersistedObject(): Driver;
  user?: UserSchema;
}

const statusEnumValues = Object.values(DriverStatusEnum); 

const schema = new Schema({
  userID: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  phone: { type: String, required: true },
  status: {
    type: String,
    enum: statusEnumValues,
    default: DriverStatusEnum.PENDING
  }
});

schema.virtual('user', {
  ref: 'User',
  localField: 'userID',
  foreignField: '_id',
  justOne: true
});

schema.methods.toPersistedObject = function(this: DriverSchema) { return toPersistedObject(this); }

export const MODEL_NAME = 'Driver';
export const DriverModel = model<DriverSchema>(MODEL_NAME, schema);
