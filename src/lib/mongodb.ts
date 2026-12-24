import mongoose from "mongoose";

type Database = typeof mongoose;
type Pool = { connecting?: Promise<Database>; retryAfter?: number };
const state = globalThis as typeof globalThis & { levrounMongo?: Pool };
const pool = (state.levrounMongo ??= {} as Pool);

// Share one handshake and a small pool per warm function. Never cache rejected
// promises or log connection strings, host names or credentials.
export default async function connectDB(): Promise<Database | null> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || !/^mongodb(?:\+srv)?:\/\//i.test(uri)) return null;
  if ((process.env.VERCEL || process.env.ALLOW_LOCAL_MONGO !== "true") && process.env.NODE_ENV === "production" &&
      /(?:\/\/|@|,)(?:localhost|127\.|0\.0\.0\.0|169\.254\.|10\.|192\.168\.|\[::1\])/i.test(uri)) return null;
  if (mongoose.connection.readyState === 1) return mongoose;
  if (pool.retryAfter && Date.now() < pool.retryAfter) return null;
  if (!pool.connecting) {
    pool.connecting = mongoose.connect(uri, {
      bufferCommands: false,
      minPoolSize:0,
      maxPoolSize:8,
      maxIdleTimeMS:60000,
      serverSelectionTimeoutMS:4500,
      connectTimeoutMS:4500,
    }).then((db) => {pool.retryAfter=0; return db;}).catch(() => {
      pool.retryAfter = Date.now()+10000;
      console.error("Levroun database unavailable. Check the deployment connection and network settings.");
      throw new Error("Database unavailable");
    }).finally(()=>{pool.connecting=undefined;});
  }
  return pool.connecting;
}
