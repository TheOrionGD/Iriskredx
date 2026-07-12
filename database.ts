import { MongoClient, Db, Collection } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/intellicredit';
let client: MongoClient | null = null;
let db: Db | null = null;

export async function connectToDatabase(): Promise<Db> {
  if (db && client) {
    return db;
  }

  console.log(`Connecting to MongoDB at: ${MONGODB_URI}`);
  client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db();
  console.log('MongoDB connected successfully!');

  return db;
}

export function getDb(): Db {
  if (!db) {
    throw new Error('Database not initialized. Call connectToDatabase first.');
  }
  return db;
}

export function getCollection<T = any>(name: string): Collection<T> {
  return getDb().collection<T>(name);
}
