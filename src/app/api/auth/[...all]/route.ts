import { auth, ensureMongoConnected } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

export async function GET(request: Request) {
  await ensureMongoConnected();
  return handler.GET(request);
}

export async function POST(request: Request) {
  await ensureMongoConnected();
  return handler.POST(request);
}