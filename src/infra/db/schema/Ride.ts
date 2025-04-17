import { Document, Schema, model } from 'mongoose';
import { RideEnum } from '@/interfaces/ride-model.interface';
import { IModelSetters, toPersistedObject } from '@/utils/mongo.utils';
import { DriverSchema } from './Driver';
import { Route, RouteSchema } from './Route';

export interface Ride {
  id: string;
  driverID: string;
  routeID: string;
  date: Date;
  departureAt: Date;
  status: RideEnum;
}

export interface RideSchema extends Omit<Ride, 'id'>, Document, IModelSetters<Ride> {
  driver?: DriverSchema,
  route?:  RouteSchema,
};

const routesEnumValues = Object.values(RideEnum);

const schema = new Schema({
  driverID:    {type: Schema.Types.ObjectId, ref: 'Driver', required: true},
  routeID:     {type: Schema.Types.ObjectId, ref: 'Route', required: true},
  date:        {type: Date, default:Date.now},
  departureAt: {type: Date},
  status: {
    type: String,
    enum: routesEnumValues,
    default: RideEnum.IN_PROGRESS
  }
});

schema.virtual('driver', {
  ref: 'Driver',
  localField: 'driverId',
  foreignField: '_id',
  justOne: true
});

schema.virtual('route', {
  ref: 'Route',
  localField: 'routeId',
  foreignField: '_id',
  justOne: true
});

schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'Ride';
export const RideModel = model<RideSchema>(MODEL_NAME, schema);