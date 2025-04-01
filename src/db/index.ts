import { MongoClient } from 'mongodb';
import { error, info } from 'encore.dev/log'

const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  error('variable mongoURI not found');
  process.exit(1);
}

const client = new MongoClient(mongoURI!);
await client.connect().then(() => {
  info('db has been initialized.')
}).catch(err => {
  error(err);
  process.exit(1);
})

const db = client.db('tmlogistica')
export {
  db
}