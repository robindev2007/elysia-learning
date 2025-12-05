import { PrismaClient } from "@/generated/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { pool } from "./pool";

// Use connection pool for better performance
const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({
  adapter,
  omit: {
    user: {
      passwordHashed: true,
      isAgreeWithTerms: true,
    },
  },
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});

export const insecurePrisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});
