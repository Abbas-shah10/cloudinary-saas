import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: ormConfig({
    contract: "prisma/contract.prisma",
    db: {
      // The CLI migration tool uses the unpooled direct string
      connection: process.env["DIRECT_URL"]!,
    },
  }),
  skills: {
    agents: [],
    check: false,
  },
});
