type LogFields = Record<string, unknown>;

function write(level: string, fields: LogFields, message: string): void {
  console.log(JSON.stringify({ level, message, ...fields }));
}

export const logger = {
  debug(fields: LogFields, message: string): void {
    write("debug", fields, message);
  },
  info(fields: LogFields, message: string): void {
    write("info", fields, message);
  },
  error(fields: LogFields, message: string): void {
    write("error", fields, message);
  },
};
