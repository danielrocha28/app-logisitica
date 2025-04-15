import { Document, Schema, model } from 'mongoose';
import { DriverRouteEnum } from '@/interfaces/driver-route-model.interface';
import { IModelSetters, toPersistedObject } from '@/utils/mongo.utils';
import { DriverSchema } from './Driver';
import { Route, RouteSchema } from './Route';

export interface DriverRoute {
  id: string;
  driverID: string;
  routeID: string;
  date: Date;
  departureAt: Date;
  status: DriverRouteEnum;
}

export interface DriverRouteSchema extends Omit<DriverRoute, 'id'>, Document, IModelSetters<DriverRoute> {
  driver?: DriverSchema,
  route?:  RouteSchema,
};

const routesEnumValues = Object.values(DriverRouteEnum);

const schema = new Schema({
  driverID:    {type: Schema.Types.ObjectId, ref: 'Driver', required: true},
  routeID:     {type: Schema.Types.ObjectId, ref: 'Route', required: true},
  date:        {type: Date, default:Date.now},
  departureAt: {type: Date},
  status: {
    type: String,
    enum: routesEnumValues,
    default: DriverRouteEnum.IN_PROGRESS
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

export const MODEL_NAME = 'DriverRoute';
export const DriverRouteModel = model<DriverRouteSchema>(MODEL_NAME, schema);