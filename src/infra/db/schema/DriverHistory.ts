import { Schema, model, Document } from 'mongoose';
import { DriverStatusEnum } from '@/interfaces/driver-model.interface';
import { IModelSetters, toPersistedObject } from '@/utils/mongo.utils';

export interface DriverHistory {
  operatorID: string;
  driverID: string;
  history: Array<{
    old: { status: Partial<DriverStatusEnum>; };
    new: { status: Partial<DriverStatusEnum>; };
    changed_at: Date;
  }>;
}

export interface DriverHistorySchema extends Omit<DriverHistory, 'id'>, Document, IModelSetters<DriverHistory> {}

const historyItemSchema = new Schema({
  old: { type: Object, required: true },
  new: { type: Object, required: true },
  changed_at: { type: Date, default: Date.now }
}, { _id: false });

const schema = new Schema({
  operatorID: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  driverID: { type: Schema.Types.ObjectId, ref: 'Driver', required: true },
  history: [historyItemSchema]
});

schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'DriverHistory';
export const DriverHistoryModel = model<DriverHistorySchema>(MODEL_NAME, schema);
