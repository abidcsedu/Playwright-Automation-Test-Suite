type LogLevel = "DEBUG" | "INFO" | "WARN" | "ERROR";

const LOG_LEVEL: LogLevel = (process.env.LOG_LEVEL as LogLevel) || "INFO";
const LEVEL_PRIORITY: Record<LogLevel, number> = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

const colors: Record<LogLevel, string> = {
  DEBUG: "\x1b[36m",
  INFO: "\x1b[32m",
  WARN: "\x1b[33m",
  ERROR: "\x1b[31m",
};
const reset = "\x1b[0m";

function log(level: LogLevel, msg: string) {
  if (LEVEL_PRIORITY[level] >= LEVEL_PRIORITY[LOG_LEVEL]) {
    console.log(`${colors[level]}[${level}] ${msg}${reset}`);
  }
}

export const logger = {
  debug: (msg: string) => log("DEBUG", msg),
  info: (msg: string) => log("INFO", msg),
  warn: (msg: string) => log("WARN", msg),
  error: (msg: string) => log("ERROR", msg),
};
