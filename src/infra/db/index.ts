import mongoose from 'mongoose';
import { Models, type CollectionsEnum } from './schema/index';
import { info } from 'encore.dev/log';

export class MongoClient {
  public MONGO_URI: string;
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
    info('MongoDB is connected.');
  }

  async disconnect() {
    await mongoose.disconnect();
    this.isConnected = false;
    info('MongoDB is disconnected.');
  }

  getCollection(collectionName: CollectionsEnum) {
    return Models[collectionName];
  }
}

type ModelMap = typeof Models;
export type MongoClientWithModels = MongoClient & {
  [K in keyof ModelMap]: ModelMap[K];
};

export type MongoClientDB = MongoClientWithModels;

export async function MongoClientDBInit() {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    throw new Error('variable MONGO_URI not found');
  }

  const mongodb: MongoClientWithModels = new MongoClient(mongoURI) as MongoClientDB;
  await mongodb.connect();
  return { mongodb }
}