import { PrismaClient } from "@prisma/client";
import { createD1Client, getCloudBindings, setCloudBindings } from "@/lib/db/d1";
import type { CloudBindings, D1Client } from "@/lib/db/d1";

export { setCloudBindings, getCloudBindings };
export type { CloudBindings };

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient; d1Client?: D1Client };

export function createPrismaClient(databaseUrl?: string): PrismaClient {
  const url = databaseUrl ?? process.env.DATABASE_URL;
  if (url?.includes("neon.tech")) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaNeon } = require("@prisma/adapter-neon");
    const adapter = new PrismaNeon({ connectionString: url });
    return new PrismaClient({ adapter } as any);
  }
  return new PrismaClient();
}

function getDefaultClient(): PrismaClient | D1Client {
  const db = getCloudBindings().DB;
  if (db) {
    if (!globalForPrisma.d1Client) {
      globalForPrisma.d1Client = createD1Client(db);
    }
    return globalForPrisma.d1Client;
  }
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

// Lazy proxy: uses Cloudflare D1 when bound in the Worker, otherwise local Postgres.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getDefaultClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
