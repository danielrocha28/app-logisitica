import { MongoClient, MongoClientWithModels } from '@/infra/db';
import { Models } from '@/infra/db/schema';
import sinon, { SinonStub } from 'sinon';
import { Model } from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

type MongooseMethods = {
  [method: string]: SinonStub;
};

type ModelStub = MongooseMethods & {
  [K in keyof Model<unknown>]: SinonStub;
};

class MongoClientStub extends MongoClient {
  constructor(mongoURI: string) {
    super(mongoURI);
    this.MONGO_URI = mongoURI;
    this.isConnected = true;
  
    Object.keys(Models).forEach((modelName) => {
      // @ts-ignore: atribuição dinâmica de propriedades
      this[modelName] = this.createModelStub(modelName);
    });
  }


  private createModelStub(modelName: string): ModelStub {
    const modelStub: ModelStub = {} as ModelStub;  
    const mongooseModel = Models[modelName as keyof typeof Models] as Model<any>;

    if (mongooseModel && mongooseModel.prototype) {
      Object.getOwnPropertyNames(Object.getPrototypeOf(mongooseModel)).forEach((method) => { 
        modelStub[method] = sinon.stub();
      });
    }

    return modelStub;
  }
}

type ModelMap = typeof Models;
export type MongoClientWithModelsStub = MongoClientStub & {
  [K in keyof ModelMap]: ModelStub;
};

export const mongodb: MongoClientWithModelsStub = new MongoClientStub('mongodb://fake@fake') as MongoClientWithModelsStub;

export const createMongoMemoryDBInstance = async function() {
  const db = await MongoMemoryServer.create({ dispose: { cleanup: { doCleanup: true, force: true }, enabled: true }});
  const uri = db.getUri();

  const mongodb = new MongoClient(uri) as MongoClientWithModels;
  return { mongodb };
}