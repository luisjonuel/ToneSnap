import { z } from "zod";

const configSchema = z.object({
  // Server
  nodeEnv: z.enum(["development", "production", "test"]).default("development"),
  port: z.coerce.number().int().positive().default(5000),
  host: z.string().default("0.0.0.0"),

  // Database
  databaseUrl: z.string().optional(),

  // AI Integration
  aiIntegrationsOpenAIBaseUrl: z.string().optional(),
  aiIntegrationsOpenAIApiKey: z.string().optional(),

  // Session
  sessionSecret: z.string().min(32).optional(),

  // Rate Limiting
  rateLimitWindowMs: z.coerce.number().int().positive().default(900000), // 15 minutes
  rateLimitMaxRequests: z.coerce.number().int().positive().default(100),

  // Logging
  logLevel: z.enum(["error", "warn", "info", "debug"]).default("info"),
  logFormat: z.enum(["json", "pretty"]).default("json"),

  // CORS
  corsOrigin: z.string().default("*"),

  // Security
  helmetEnabled: z.coerce.boolean().default(true),
  trustProxy: z.coerce.boolean().default(false),
});

export type Config = z.infer<typeof configSchema>;

class ConfigService {
  private config: Config;

  constructor() {
    try {
      this.config = configSchema.parse({
        nodeEnv: process.env.NODE_ENV,
        port: process.env.PORT,
        host: process.env.HOST,
        databaseUrl: process.env.DATABASE_URL,
        aiIntegrationsOpenAIBaseUrl: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
        aiIntegrationsOpenAIApiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
        sessionSecret: process.env.SESSION_SECRET,
        rateLimitWindowMs: process.env.RATE_LIMIT_WINDOW_MS,
        rateLimitMaxRequests: process.env.RATE_LIMIT_MAX_REQUESTS,
        logLevel: process.env.LOG_LEVEL,
        logFormat: process.env.LOG_FORMAT,
        corsOrigin: process.env.CORS_ORIGIN,
        helmetEnabled: process.env.HELMET_ENABLED,
        trustProxy: process.env.TRUST_PROXY,
      });
    } catch (error) {
      console.error("Configuration validation failed:", error);
      throw new Error("Invalid configuration");
    }
  }

  get() {
    return this.config;
  }

  isDevelopment(): boolean {
    return this.config.nodeEnv === "development";
  }

  isProduction(): boolean {
    return this.config.nodeEnv === "production";
  }

  isTest(): boolean {
    return this.config.nodeEnv === "test";
  }
}

export const config = new ConfigService();
