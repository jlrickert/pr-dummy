type QueryResult<T = Record<string, unknown>> = {
  rows: T[];
};

export const db = {
  async query<T = Record<string, unknown>>(_sql: string, _params: unknown[] = []): Promise<QueryResult<T>> {
    return { rows: [] };
  },
  select() {
    return {
      from() {
        return {
          where() {
            return {
              limit() {
                return [];
              },
            };
          },
        };
      },
    };
  },
};
