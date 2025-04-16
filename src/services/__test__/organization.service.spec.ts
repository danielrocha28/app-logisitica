import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'bun:test';
import { OrganizationService } from '@/services/organization.service';
import { mongodb_memory_server as mongodb } from '@/stubs/db.stub';

describe('OrganizationService', () => {
  let service: OrganizationService;

  beforeAll(async () => {
    await mongodb.connect();
  });

  afterAll(async () => {
    await mongodb.disconnect();
  });

  beforeEach(() => {
    service = new OrganizationService(mongodb);
  });

  it('should throw an error when coordinates array is invalid', async () => {
    const payload = {
      name: 'Invalid Org',
     //force invalid array if unknown the aplication running bad if pass more than 2 number
      coordinates: [123.45, 67.89, 10.11] as unknown as [number, number],
    };

    expect(service.createOrganization(payload)).rejects.toThrow(
      'Coordinates must be an array of [longitude, latitude]'
    );
  });

  it('should throw an error when it tries to save duplicate region.', async () => {
    const payload = {
      name: 'São Paulo',
      coordinates: [123.45, 67.89] as [number, number],
    };

    await service.createOrganization(payload)

    expect(service.createOrganization(payload)).rejects.toThrow(
      'Organization with this name already exists'
    );
  });
});
