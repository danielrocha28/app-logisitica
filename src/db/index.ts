import { error, info } from 'encore.dev/log';
import mongoose from 'mongoose';
import { Models, type CollectionsEnum } from './schema/index';

const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  error('variable mongoURI not found');
  process.exit(1);
}

class MongoClient {
  private MONGO_URI: string;
  public isConnected: boolean;

  constructor(mongoURI: string) {
    this.MONGO_URI = mongoURI;
    this.isConnected = false;

    Object.keys(Models).forEach((name) => {
      // @ts-ignore: atribuição dinâmica de propriedades
      this[name] = Models[name as keyof typeof Models];
    });
  }

  async connect() {
    await mongoose.connect(this.MONGO_URI);
    this.isConnected = true;
    info('MongoDB connected');
  }

  async disconnect() {
    await mongoose.disconnect();
    this.isConnected = false;
    info('MongoDB disconnected');
  }

  getCollection(collectionName: CollectionsEnum) {
    return Models[collectionName];
  }
}

type ModelMap = typeof Models;
type MongoClientWithModels = MongoClient & {
  [K in keyof ModelMap]: ModelMap[K];
};

export const mongodb: MongoClientWithModels = new MongoClient(mongoURI) as MongoClientWithModels;
