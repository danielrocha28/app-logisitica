export interface GeoJSONArea {
  type: string;
  geometry: {
    type: string;
    coordinates: number[][][] | number[][][][];
  };
  properties: {
    name: string;
  };
};

export interface AreaToGeoJSONDTO {};
export type AreaToGeoJSONResponse = GeoJSONArea[];