import { DatabaseProvider } from './database.provider';
import { error } from 'encore.dev/log';

export class DatabaseService {
  private db: any;

  constructor(databaseProvider: DatabaseProvider) {
    this.db = databaseProvider.getDb();
  }

  async query(collectionName: string, filter: object) {
    try {
      const collection = this.db.collection(collectionName);
      return await collection.find(filter).toArray();
    } catch (err) {
      error('Error querying the database:', err);
      throw err;
    }
  }

  async insert(collectionName: string, document: object) {
    try {
      const collection = this.db.collection(collectionName);
      return await collection.insertOne(document);
    } catch (err) {
      error('Error inserting document into database:', err);
      throw err;
    }
  }
}
