import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { DB_CONFIG } from "./server.config.js";

const adapter = new PrismaMariaDb({
  host: DB_CONFIG.host,
  port: DB_CONFIG.port,
  user: DB_CONFIG.user,
  database: DB_CONFIG.database,
  password: DB_CONFIG.password,
  allowPublicKeyRetrieval: true,
});

export const prisma = new PrismaClient({
  adapter,
});

export async function connectToDatabase() {
  try {
    await prisma.$connect();

    console.log("[Database]: Connected Successfully");
  } catch (error) {
    console.error("[Database]: Failed to connect", error);
    process.exit(1);
  }
}