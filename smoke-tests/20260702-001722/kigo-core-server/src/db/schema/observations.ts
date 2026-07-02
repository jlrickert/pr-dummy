import { index, jsonb, pgTable, real, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const observations = pgTable(
  "observations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    domain: text("domain").notNull(),
    pattern: text("pattern").notNull(),
    description: text("description").notNull(),
    confidence: real("confidence").notNull(),
    sourceTraceIds: jsonb("source_trace_ids").notNull().$type<string[]>().default([]),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    domainPatternIdx: index("observations_domain_pattern_idx").on(table.domain, table.pattern),
  }),
);
