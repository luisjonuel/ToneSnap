import { config } from "../config";

export enum LogLevel {
  ERROR = 0,
  WARN = 1,
  INFO = 2,
  DEBUG = 3,
}

interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  meta?: any;
}

class Logger {
  private logLevel: LogLevel;
  private format: "json" | "pretty";

  constructor() {
    const cfg = config.get();
    this.format = cfg.logFormat;

    const levelMap: Record<string, LogLevel> = {
      error: LogLevel.ERROR,
      warn: LogLevel.WARN,
      info: LogLevel.INFO,
      debug: LogLevel.DEBUG,
    };

    this.logLevel = levelMap[cfg.logLevel] ?? LogLevel.INFO;
  }

  private shouldLog(level: LogLevel): boolean {
    return level <= this.logLevel;
  }

  private formatLog(entry: LogEntry): string {
    if (this.format === "json") {
      return JSON.stringify(entry);
    }

    const { timestamp, level, message, meta } = entry;
    let output = `[${timestamp}] ${level.toUpperCase()}: ${message}`;

    if (meta) {
      output += ` ${JSON.stringify(meta)}`;
    }

    return output;
  }

  private log(level: LogLevel, levelName: string, message: string, meta?: any): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: levelName,
      message,
      ...(meta && { meta }),
    };

    const formatted = this.formatLog(entry);

    if (level === LogLevel.ERROR) {
      console.error(formatted);
    } else if (level === LogLevel.WARN) {
      console.warn(formatted);
    } else {
      console.log(formatted);
    }
  }

  error(message: string, meta?: any): void {
    this.log(LogLevel.ERROR, "error", message, meta);
  }

  warn(message: string, meta?: any): void {
    this.log(LogLevel.WARN, "warn", message, meta);
  }

  info(message: string, meta?: any): void {
    this.log(LogLevel.INFO, "info", message, meta);
  }

  debug(message: string, meta?: any): void {
    this.log(LogLevel.DEBUG, "debug", message, meta);
  }

  http(method: string, path: string, statusCode: number, duration: number, meta?: any): void {
    const message = `${method} ${path} ${statusCode} in ${duration}ms`;
    this.info(message, meta);
  }
}

export const logger = new Logger();
