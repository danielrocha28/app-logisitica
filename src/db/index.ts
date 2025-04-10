import mongoose from 'mongoose';
import { Models, type CollectionsEnum } from './schema/index';
import { MongoClientWithModelsStub } from '@/stubs/db.stub';

const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  throw new Error('variable mongoURI not found');
}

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
    console.log('MongoDB connected');
  }

  async disconnect() {
    await mongoose.disconnect();
    this.isConnected = false;
    console.log('MongoDB disconnected');
  }

  getCollection(collectionName: CollectionsEnum) {
    return Models[collectionName];
  }
}

type ModelMap = typeof Models;
export type MongoClientWithModels = MongoClient & {
  [K in keyof ModelMap]: ModelMap[K];
};

export const mongodb: MongoClientWithModels = new MongoClient(mongoURI) as MongoClientWithModels;

export type MongoClientDB = MongoClientWithModels | MongoClientWithModelsStub;