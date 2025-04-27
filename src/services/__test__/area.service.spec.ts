import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'bun:test';
import { AreaService } from '@/services/area.service';

import { createMongoMemoryDBInstance } from '@/stubs/db.stub';

const { mongodb } = await createMongoMemoryDBInstance();

describe('AreaService', () => {
  let service: AreaService;

  const area = {
    municipality: 'São Paulo',
    abbrev_state: 'SP',
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-46.549325, -23.356293999],
        [-46.542137, -23.358151999],
        [-46.540000, -23.354000],
        [-46.549325, -23.356293999]
      ]]
    }
  };

  beforeAll(async () => {
    await mongodb.connect();
    await mongodb.Area.create(area);
  });
  
  afterAll(async () => {
    await mongodb.disconnect();

  });

  beforeEach(() => {
    service = new AreaService(mongodb);
  });

  it('should return a valid geojson', async () => {
    const areas = await service.areasToGeoJSON({})

    expect(areas).not.toBeEmptyObject();
    expect(areas[0].properties.name).toBe(area.municipality);
    expect(areas[0].geometry.coordinates).not.toBeEmptyObject();
  });
});