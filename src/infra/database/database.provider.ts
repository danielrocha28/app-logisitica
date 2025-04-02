import { MongoClient } from 'mongodb';
import { error, info } from 'encore.dev/log';

export class DatabaseProvider {
  private client: MongoClient;
  private db: any;

  constructor(mongoURI: string, dbName: string) {
    if (!mongoURI) {
      error('Variable MONGO_URI not found');
      process.exit(1);
    }

    this.client = new MongoClient(mongoURI);
    this.db = this.client.db(dbName);
  }

  async connect() {
    try {
      await this.client.connect();
      info('Database has been initialized.');
    } catch (err) {
      error('Failed to connect to the database:', err);
      process.exit(1);
    }
  }

  getDb() {
    return this.db;
  }

  async close() {
    await this.client.close();
  }
}
