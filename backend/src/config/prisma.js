import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '../generated/prisma/client.js';
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("Thiếu biến DATABASE_URL trong file .env");
}
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });
//# sourceMappingURL=prisma.js.map