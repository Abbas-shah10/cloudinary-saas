import { postgres18, postgresDriver } from "@prisma/orm-postgres/config";
import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "prisma/contract.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      // The CLI migration tool uses the unpooled direct string
      connection: process.env.DATABASE_URL_UNPOOLED!,
    },
  }),
  skills: {
    agents: [],
    check: false,
  },
});
