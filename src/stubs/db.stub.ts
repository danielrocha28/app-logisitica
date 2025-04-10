import { MongoClient, MongoClientWithModels } from '@/db';
import { Models } from '@/db/schema';
import sinon, { SinonStub } from 'sinon';
import { Model } from 'mongoose';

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

export const mongodb_memory_server: (uri: string) => MongoClientWithModels = (uri) => new MongoClient(uri) as MongoClientWithModels;