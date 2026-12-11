import { auth, ensureMongoConnected } from "@/lib/auth";
import { headers } from "next/headers";

export const getSession = async () => {
  "use server";
  await ensureMongoConnected();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
};