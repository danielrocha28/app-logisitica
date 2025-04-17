import fastJson, { ObjectSchema } from 'fast-json-stringify';
import { GeoJSONArea } from '@/interfaces/area.interface';

const GeoJSONSchema: ObjectSchema = {
  type: "object",
  properties: {
    type: { type: "string" },
    geometry: {
      type: "object",
      properties: {
        type: { type: "string" },
        coordinates: {
          anyOf: [
            {
              type: "array",
              items: {
                type: "array",
                items: {
                  type: "array",
                  items: { type: "number" }
                }
              }
            },
            {
              type: "array",
              items: {
                type: "array",
                items: {
                  type: "array",
                  items: {
                    type: "array",
                    items: { type: "number" }
                  }
                }
              }
            }
          ]
        }
      }
    },
    properties: {
      type: "object",
      properties: {
        nome: { type: "string" }
      }
    }
  }
};

export const FastStringifyGeoJSON = fastJson(GeoJSONSchema)<GeoJSONArea>;