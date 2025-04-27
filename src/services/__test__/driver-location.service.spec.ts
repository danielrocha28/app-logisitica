import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'bun:test';
import { DriverLocationService } from '@/services/driver-location.service';
import { createMongoMemoryDBInstance } from '@/stubs/db.stub';

const { mongodb } = await createMongoMemoryDBInstance();

describe('DriverLocationService', () => {
  let service: DriverLocationService;
  let driverID: string;
  let coordinates: [number, number];

  beforeAll(async () => {
    await mongodb.connect();
  });

  afterAll(async () => {
    await mongodb.disconnect();

  });

  beforeEach(() => {
    driverID = '609e125de123456789012345';
    coordinates = [-46.6598692, -23.526469]; // São Paulo Barra Funda (GeoJSON: [longitude, latitude])
    service = new DriverLocationService(mongodb);
  });

  it('should track and retrieve driver location correctly', async () => {
    await service.trackDriverLocation({ driverID, coordinates });

    const result = await service.getDriverLocation({ id: driverID });

    expect(result.driverLocation.driverID.toString()).toBe(driverID);
    expect(result.driverLocation.location.type).toBe("Point");
    expect(result.driverLocation.location.coordinates[0]).toBeCloseTo(coordinates[0]);
    expect(result.driverLocation.location.coordinates[1]).toBeCloseTo(coordinates[1]);
    expect(result.driverLocation.last_update).toBeInstanceOf(Date);
  });

  it('should update last_update timestamp', async () => {
    await service.trackDriverLocation({ driverID, coordinates });
    const { driverLocation } = await service.getDriverLocation({ id: driverID });

    const now = new Date();
    const lastUpdate = new Date(driverLocation.last_update);

    expect(Math.abs(now.getTime() - lastUpdate.getTime())).toBeLessThan(5000);
  });
});
