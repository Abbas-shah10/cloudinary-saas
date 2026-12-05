#!/usr/bin/env -S node
import type { Contract as Start } from "../../snapshots/2792f25bd4f4379a7309c9c35d1860f2551ce2168242f7e0991290e6bb4434a1/contract";
import startContract from "../../snapshots/2792f25bd4f4379a7309c9c35d1860f2551ce2168242f7e0991290e6bb4434a1/contract.json" with { type: "json" };
import type { Contract as End } from "../../snapshots/70a5b7e4001d2066c22eb422a9073b06ba4004eeebbdd873be94ea01a5b3fab1/contract";
import endContract from "../../snapshots/70a5b7e4001d2066c22eb422a9073b06ba4004eeebbdd873be94ea01a5b3fab1/contract.json" with { type: "json" };
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.alterColumnType({
        schema: "public",
        table: "Video",
        column: "duration",
        type: "float8",
        using: `CAST("duration" AS double precision)`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
