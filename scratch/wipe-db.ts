import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI || '';

async function wipe() {
  if (!uri) {
    throw new Error('MONGODB_URI is not set in environment.');
  }
  console.log('Connecting to MongoDB database...');
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  
  console.log('Clearing applications collection...');
  const appResult = await db.collection('applications').deleteMany({});
  console.log(`Deleted ${appResult.deletedCount} applications.`);

  console.log('Clearing audit-logs collection...');
  const auditResult = await db.collection('audit-logs').deleteMany({});
  console.log(`Deleted ${auditResult.deletedCount} audit logs.`);

  console.log('Clearing notifications collection...');
  const notifyResult = await db.collection('notifications').deleteMany({});
  console.log(`Deleted ${notifyResult.deletedCount} notifications.`);
  
  console.log('MongoDB database wiped successfully!');
  await client.close();
}

wipe().catch(console.error);
