import { Document, Schema, model } from 'mongoose';
import { toPersistedObject, type IModelSetters } from '@/utils/mongo.utils';

export interface Route {
  id: string;
  shipment: string;
}

export interface RouteSchema extends Omit<Route, 'id'>, Document, IModelSetters<Route> {}

const schema = new Schema<RouteSchema>({
  shipment: { type: String, required: true }
});

schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'Route';
export const RouteModel = model<RouteSchema>(MODEL_NAME, schema);
