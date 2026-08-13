import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import "dotenv/config";

function requireEnv(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
}

const adapter = new PrismaMariaDb({
    host: requireEnv('DB_HOST'),
    user: requireEnv('DB_USER'),
    database: requireEnv('DB_NAME'),
    password: requireEnv('DB_PASSWORD')
});

export const prisma = new PrismaClient({
    adapter
});

export async function connectToDatabase() {
    try {
        await prisma.$connect();
        console.log('[Database]: Connected Successfully');
    } catch (error) {
        console.error('[Database]: Failed to connect', error);
        process.exit(1);
    }
}