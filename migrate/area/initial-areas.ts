import { MongoClientDBInit } from '@/infra/db';
import { AreaGeometryTypeEnum } from '@/interfaces/area-model.interface';
import * as fs from 'fs';

interface GeoJSONFeature {
  type: string;
  properties: {
    code_muni: number;
    name_muni: string;
    code_state: number;
    abbrev_state: string;
    name_state: string;
    code_region: number;
    name_region: string;
  };
  geometry: {
    type: string;
    coordinates: number[][][];
  };
}

interface GeoJSON {
  type: string;
  name: string;
  crs: {
    type: string;
    properties: {
      name: string;
    };
  };
  features: GeoJSONFeature[];
}

async function readGeoJSONFile(path: string) {
  await mongodb.connect();

  const rawData = fs.readFileSync(path, 'utf-8');
  const geoData: GeoJSON = JSON.parse(rawData);

  const documents = geoData.features.map((feature) => {
    const { name_muni, abbrev_state } = feature.properties;
    const { type, coordinates } = feature.geometry;

    return {
      municipality: name_muni,
      abbrev_state,
      geometry: {
        type: type as AreaGeometryTypeEnum,
        coordinates
      }
    };
  });

  const inserted = await mongodb.Area.insertMany(documents.filter(document => !!document.geometry.coordinates));
  console.log(`✅ It has been inserted ${inserted.length} documents successfully.`);
}

const filePath = './migrate/area/municipality_zone.json';
await readGeoJSONFile(filePath);
process.exit()