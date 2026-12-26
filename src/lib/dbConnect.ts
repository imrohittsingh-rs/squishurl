import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
}

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
  mongoConnectPromise?: Promise<MongoClient>;
};

export const client =
  globalForMongo.mongoClient ??
  new MongoClient(uri, {
    maxPoolSize: 10,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    socketTimeoutMS: 30000,
    maxIdleTimeMS: 60000,
  });

globalForMongo.mongoClient = client;

export const db = client.db();

export async function connectToDatabase(): Promise<MongoClient> {
  if (!globalForMongo.mongoConnectPromise) {
    globalForMongo.mongoConnectPromise = client.connect().catch((error) => {
      globalForMongo.mongoConnectPromise = undefined;
      throw error;
    });
  }

  try {
    return await globalForMongo.mongoConnectPromise;
  } finally {
    // Allow future calls to invoke client.connect() (instant no-op when open,
    // and recreates the topology automatically if a previous error closed it).
    globalForMongo.mongoConnectPromise = undefined;
  }
}
