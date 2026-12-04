import { contractFromJson } from "@prisma/orm-postgres/static";
import postgres from "@prisma/orm-postgres/runtime";
import type { Contract } from "./contract";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({
  contract: contract,
  url: process.env.DATABASE_URL_POOLED, // Or the connection string you need
});
