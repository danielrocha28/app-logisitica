import { Document, Schema, model } from 'mongoose';
import { toPersistedObject, type IModelSetters } from '@/utils/mongo.utils';
import { AreaSchema } from './Area';

export interface Organization {
  id: string;
  name: string;
  areaID?: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
}

export interface OrganizationSchema extends Omit<Organization, 'id'>, Document, IModelSetters<Organization> {
  area?: AreaSchema;
}

const schema = new Schema({
  name: { type: String, required: true, trim: true },

  areaID: { type: Schema.Types.ObjectId, ref: 'Area', required: false },

  location: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: function (value: number[]) {
          return value.length === 2;
        },
        message: 'Coordinates must be an array of [longitude, latitude]',
      },
    },
  },
});

schema.index({ location: '2dsphere' });
schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'Organization';
export const OrganizationModel = model<OrganizationSchema>(MODEL_NAME, schema);
