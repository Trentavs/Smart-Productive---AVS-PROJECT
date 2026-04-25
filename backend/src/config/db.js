import { MongoClient } from "mongodb";
import { env } from "./env.js";

let client;
let db;

export async function connectDb() {
  if (db) return db;

  client = new MongoClient(env.mongodbUri);
  await client.connect();
  db = client.db(env.mongodbDb);

  console.log(`✅ MongoDB connected: db="${env.mongodbDb}"`);
  return db;
}

export function getDb() {
  if (!db) throw new Error("DB not connected. Call connectDb() first.");
  return db;
}