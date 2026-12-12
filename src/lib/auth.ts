import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

const MONGODB_URL =
  process.env.MONGODB_URL?.trim() || "mongodb://127.0.0.1:27017";

const client =
  globalForMongo._mongoClient ??
  new MongoClient(MONGODB_URL, {
    maxPoolSize: 10,
    maxIdleTimeMS: 30_000,
    serverSelectionTimeoutMS: 15_000,
    connectTimeoutMS: 10_000,
    socketTimeoutMS: 20_000,
    retryWrites: true,
  });

globalForMongo._mongoClient = client;

export const ensureMongoConnected = () => {
  if (!process.env.MONGODB_URL?.trim()) {
    throw new Error("MONGODB_URL environment variable is not set.");
  }
  return client.connect();
};

export const db = client.db("MentorLagbe");

const baseAdapter = mongodbAdapter(db);
const resilientAdapter: typeof baseAdapter = (options) => {
  const adapter = baseAdapter(options);
  return new Proxy(adapter, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (typeof value !== "function") return value;
      return async (...args: unknown[]) => {
        await ensureMongoConnected();
        return value.apply(target, args);
      };
    },
  });
};

// Resolve the canonical app URL: explicit env var > Vercel production/preview URL > localhost
const APP_URL =
  process.env.BETTER_AUTH_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "http://localhost:3000";

export const auth = betterAuth({
  baseURL: APP_URL,
  trustedOrigins: [
    "http://localhost:3000",
    "https://*.vercel.app",
    APP_URL,
    ...(process.env.NEXT_PUBLIC_APP_URL ? [process.env.NEXT_PUBLIC_APP_URL] : []),
  ],
  secret: process.env.BETTER_AUTH_SECRET as string,
  emailAndPassword: {
    enabled: true,
  },
   socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
  user: {
    additionalFields: {
      phoneNumber: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      role: {
        type: ["student", "tutor", "admin"],
        required: false,
        defaultValue: "student",
        input: true,
      },
      plan: {
        type: ["free", "pro"],
        defaultValue: "free",
        input: false,
      },
      bio: {
        type: "string",
        defaultValue: " ",
        input: false,
      }
    },
  },
  database: resilientAdapter,
  plugins: [jwt(), nextCookies()],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },
});
