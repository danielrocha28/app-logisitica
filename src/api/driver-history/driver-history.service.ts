import { api } from 'encore.dev/api';
import { MongoClientDBInit } from '@/infra/db';
import { DriverHistoryService  } from '@/services/driver-history.service';
import {
  UpdateDriverHistoryDTO,
  UpdateDriverHistoryResponse
} from '@/interfaces/driver-history.interface';
import { Subscription } from 'encore.dev/pubsub';
import { DriverHasBeenUpdatedTopic } from '@/api/driver/driver';

const { mongodb } = await MongoClientDBInit();
const service = new DriverHistoryService(mongodb);

export const updateDriverHistory = api<UpdateDriverHistoryDTO, UpdateDriverHistoryResponse>(
  { expose: false, method: 'POST' },
  async (payload) => (await service.updateDriverHistory(payload))
);

const _ = new Subscription(DriverHasBeenUpdatedTopic, "update-driver-history", {
  handler: async (event) => (await updateDriverHistory(event)),
});