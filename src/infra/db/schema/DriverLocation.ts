import { Document, Schema, model } from 'mongoose';
import { toPersistedObject, type IModelSetters } from '@/utils/mongo.utils';
import { Driver } from './Driver';

export interface DriverLocation {
  id: string;
  driverID: string;
  location: { 
    type: 'Point';
    coordinates: [number, number]; 
  };
  last_update: Date;
}

export interface DriverLocationSchema extends Omit<DriverLocation, 'id'>, Document, IModelSetters<DriverLocation> {}

const schema = new Schema ({
  driverID: {type: Schema.Types.ObjectId, ref: 'Driver', required: true},

  location: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: {
      type: [Number],
      requiered: true,
      validate: { 
        validator: function (value: number[]) {
          return value.length === 2;
        },
        message: 'Coordinates must be an array of [longitude, latitude]',
      },
    },
  },
  last_update: { type: Date, required: true, default: Date.now},
});

schema.index({ location: '2dsphere' });
schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'DriverLocation';
export const DriverLocationModel = model<DriverLocationSchema>(MODEL_NAME, schema);