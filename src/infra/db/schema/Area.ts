import { Document, Schema, model } from 'mongoose';
import { toPersistedObject, type IModelSetters } from '@/utils/mongo.utils';
import { AreaGeometryTypeEnum } from '@/interfaces/area-model.interface';

export interface Area {
  id: string;
  municipality: string;
  abbrev_state: string;
  geometry: {
    type: AreaGeometryTypeEnum,
    coordinates: [[[number]]] | [[[[number]]]]
  }
}

export interface AreaSchema extends Omit<Area, 'id'>, Document, IModelSetters<Area> {};

const geometryTypeEnum = Object.values(AreaGeometryTypeEnum);

const schema = new Schema({
  municipality: {
    type: String,
    required: true
  },
  abbrev_state: {
    type: String,
    required: true
  },
  geometry: {
    type: {
      type: String,
      enum: geometryTypeEnum,
      required: true
    },
    coordinates: {
      type: Schema.Types.Mixed,
      required: true
    }
  }
});

schema.index({ geometry: '2dsphere' });
schema.methods.toPersistedObject = toPersistedObject;

export const MODEL_NAME = 'Area';
export const AreaModel = model<AreaSchema>(MODEL_NAME, schema);
