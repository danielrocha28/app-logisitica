import { Document, Schema, model } from 'mongoose';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { toPersistedObject, type IModelSetters } from '@/utils/mongo.utils';
import { UserSchema } from './User';
import { Area, AreaSchema } from './Area';

export interface Driver {
  id: string;
  userID: string;
  phone: string;
  status: DriverStatusEnum;
}

export interface DriverSchema extends Omit<Driver, 'id'>, Document, IModelSetters<Driver> {
  user?: UserSchema;
  area?: AreaSchema;
}

const statusEnumValues = Object.values(DriverStatusEnum);
 
const schema = new Schema({
  userID: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  areaID: { type: Schema.Types.ObjectId, ref: 'Area', required: false },
  phone: { type: String, required: true },
  status: {
    type: String,
    enum: statusEnumValues,
    default: DriverStatusEnum.PENDING
  },
});

schema.virtual('user', {
  ref: 'User',
  localField: 'userID',
  foreignField: '_id',
  justOne: true
});

schema.virtual('area', {
  ref: 'Area',
  localField: 'areaID',
  foreignField: '_id',
  justOne: true
});

schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'Driver';
export const DriverModel = model<DriverSchema>(MODEL_NAME, schema);