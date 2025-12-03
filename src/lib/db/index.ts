import { PrismaClient } from "@/generated/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({
  adapter,
  omit: {
    user: {},
  },
});

export const insecurePrisma = new PrismaClient({ adapter });
