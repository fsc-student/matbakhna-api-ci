import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  // prisma generate does not need a database, so CI can run it without DATABASE_URL
  datasource: { url: process.env.DATABASE_URL ?? "postgresql://matbakhna:change-me@localhost:5432/matbakhna" },
});
