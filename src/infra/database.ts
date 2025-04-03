import { DatabaseProvider } from "./database/database.provider";
import { DatabaseService } from "./database/database.service";

const mongoURI = process.env.MONGO_URI!;
const dbName = "tmlogistica";

const dbProvider = new DatabaseProvider(mongoURI, dbName);

async function initializeDatabase() {
  await dbProvider.connect();
}

initializeDatabase();

export const db = dbProvider.getDb();
export const databaseService = new DatabaseService(dbProvider);
export default dbProvider;
