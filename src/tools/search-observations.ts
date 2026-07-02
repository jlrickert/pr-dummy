import { eq, ilike } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db/connection.js";
import { observations } from "../db/schema/observations.js";
import type { Tool } from "./types.js";

const inputSchema = z.object({
  domain: z.string().optional(),
  patternKeyword: z.string().optional(),
  limit: z.number().optional().default(50),
});

export const factorySearchObservations: Tool = {
  name: "factory.searchObservations",
  description: "Search stored factory observations",
  inputSchema,
  async execute(input: unknown) {
    const query = inputSchema.parse(input);
    const conditions = [];

        if (query.domain) conditions.push(eq(observations.domain, query.domain));
        if (query.patternKeyword) conditions.push(ilike(observations.pattern, `%${query.patternKeyword}%`));

        const results = await db
          .select()
          .from(observations)
          .where(conditions)
          .limit(query.limit);

    return results;
  },
};
