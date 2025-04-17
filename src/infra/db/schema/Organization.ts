import { Document, Schema, model } from 'mongoose';
import { toPersistedObject, type IModelSetters } from '@/utils/mongo.utils';
import { AreaModel, AreaSchema } from './Area';

export interface Organization {
  id: string;
  name: string;
  areaID: string;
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

schema.pre('save', async function (next) {
  if (!(this.isNew || this.isModified('location.coordinates'))) { return next(); }
  const point = this.location!;
  const area = await AreaModel.findOne({ geometry: { $geoIntersects: { $geometry: point } } });

  if (area && (!this.areaID || this.areaID.toString() !== area.id)) { this.areaID = area.id; }
  else if (!area && this.areaID) { this.areaID = undefined; }

  next();
});

export const MODEL_NAME = 'Organization';
export const OrganizationModel = model<OrganizationSchema>(MODEL_NAME, schema);
