# ToneSnap Architecture

This document describes the production-quality architecture of the ToneSnap application.

## Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Architecture Patterns](#architecture-patterns)
- [Core Components](#core-components)
- [Configuration](#configuration)
- [Error Handling](#error-handling)
- [Logging](#logging)
- [API Design](#api-design)
- [Security](#security)

## Overview

ToneSnap is a full-stack music education application built with a modern, production-ready architecture. The application follows best practices for scalability, maintainability, and security.

## Project Structure

```
ToneSnap/
├── client/                 # React frontend
│   └── src/
│       ├── components/    # UI components
│       ├── pages/         # Page components
│       ├── contexts/      # React contexts
│       ├── hooks/         # Custom hooks
│       └── lib/           # Utilities
│
├── server/                # Express backend
│   ├── config/           # Configuration management
│   │   └── index.ts      # Centralized config with validation
│   │
│   ├── controllers/      # Business logic handlers
│   │   ├── contentController.ts
│   │   ├── lessonController.ts
│   │   ├── moduleController.ts
│   │   ├── progressController.ts
│   │   ├── quizController.ts
│   │   └── statsController.ts
│   │
│   ├── middleware/       # Express middleware
│   │   ├── errorHandler.ts    # Error handling & async wrapper
│   │   ├── rateLimiter.ts     # Rate limiting
│   │   ├── requestLogger.ts   # HTTP request logging
│   │   └── validator.ts       # Input validation
│   │
│   ├── routes/          # API route definitions
│   │   ├── index.ts     # Route registration
│   │   ├── contentRoutes.ts
│   │   ├── lessonRoutes.ts
│   │   ├── moduleRoutes.ts
│   │   ├── progressRoutes.ts
│   │   ├── quizRoutes.ts
│   │   └── statsRoutes.ts
│   │
│   ├── utils/           # Utility functions
│   │   ├── errors.ts    # Custom error classes
│   │   └── logger.ts    # Structured logging
│   │
│   ├── app.ts           # Express app configuration
│   ├── index.ts         # Server entry point
│   ├── storage.ts       # Data persistence layer
│   ├── contentService.ts  # AI content generation
│   └── streakService.ts   # User streak tracking
│
├── shared/              # Shared types and schemas
│   └── schema.ts        # Zod schemas and TypeScript types
│
└── .env.example         # Environment variables template
```

## Technology Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Validation**: Zod
- **Build**: esbuild
- **Development**: tsx (TypeScript execution)

### Frontend
- **Framework**: React 18
- **Router**: Wouter
- **State Management**: TanStack Query
- **UI Components**: Radix UI
- **Styling**: TailwindCSS
- **Build**: Vite

### Database
- **Current**: In-memory storage (development)
- **Production-Ready**: PostgreSQL with Drizzle ORM

## Architecture Patterns

### 1. Layered Architecture

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│  (Routes/Controllers/Middleware)    │
├─────────────────────────────────────┤
│         Business Logic Layer        │
│      (Services/Controllers)         │
├─────────────────────────────────────┤
│         Data Access Layer           │
│      (Storage/Repositories)         │
└─────────────────────────────────────┘
```

### 2. Dependency Injection
- Services are injected into controllers
- Configuration is centralized and validated
- Easy to mock for testing

### 3. Error Handling Strategy
- Custom error classes for different scenarios
- Centralized error middleware
- Consistent error responses
- Operational vs programming errors distinction

## Core Components

### Configuration (`server/config/`)

Centralized configuration management with validation:

```typescript
const config = new ConfigService();
const cfg = config.get();

if (config.isDevelopment()) {
  // Development-specific logic
}
```

Features:
- Environment variable validation with Zod
- Type-safe configuration access
- Default values for all settings
- Environment-specific helpers

### Error Handling (`server/utils/errors.ts`)

Custom error classes for different scenarios:

- `AppError` - Base error class
- `ValidationError` - Input validation failures (400)
- `NotFoundError` - Resource not found (404)
- `UnauthorizedError` - Authentication required (401)
- `ForbiddenError` - Insufficient permissions (403)
- `DatabaseError` - Database failures (500)
- `ExternalServiceError` - Third-party service failures (503)

### Logging (`server/utils/logger.ts`)

Structured logging with levels:

```typescript
logger.info("User action", { userId, action });
logger.error("Operation failed", { error, context });
logger.debug("Debug info", { details });
logger.http(method, path, statusCode, duration, meta);
```

Features:
- JSON or pretty-print format
- Log levels: error, warn, info, debug
- Automatic timestamp inclusion
- Metadata support
- HTTP request logging

### Middleware

#### Error Handler (`middleware/errorHandler.ts`)
- Catches all errors
- Formats consistent error responses
- Logs errors with context
- Distinguishes operational vs programming errors
- Development vs production error details

#### Request Logger (`middleware/requestLogger.ts`)
- Logs all API requests
- Captures response time
- Logs response for errors
- Structured log format

#### Validator (`middleware/validator.ts`)
- Input validation using Zod schemas
- Validates body, query, and params
- Automatic error formatting

#### Rate Limiter (`middleware/rateLimiter.ts`)
- Prevents abuse
- Configurable limits
- Per-IP tracking
- Automatic cleanup

### Controllers

Controllers handle business logic and coordinate between services:

```typescript
export class ModuleController {
  async getAllModules(req: Request, res: Response): Promise<void> {
    try {
      const modules = await storage.getAllModules();
      res.json({ success: true, data: modules });
    } catch (error) {
      throw new DatabaseError("Failed to fetch modules");
    }
  }
}
```

Benefits:
- Separation of concerns
- Testable business logic
- Consistent error handling
- Type-safe operations

### Routes

Routes define API endpoints and wire up middleware/controllers:

```typescript
router.get(
  "/:id",
  validate({ params: commonSchemas.id }),
  asyncHandler(moduleController.getModuleById.bind(moduleController))
);
```

Features:
- RESTful design
- Input validation
- Automatic error handling
- Clear endpoint documentation

## Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Server
NODE_ENV=development
PORT=5000
HOST=0.0.0.0

# Database
DATABASE_URL=postgresql://...

# AI Integration
AI_INTEGRATIONS_OPENAI_API_KEY=...

# Security
SESSION_SECRET=...
```

### Configuration Service

All configuration is validated and type-safe:

```typescript
const cfg = config.get();
cfg.port          // number
cfg.nodeEnv       // "development" | "production" | "test"
cfg.isDevelopment() // boolean
```

## Error Handling

### Three-Layer Error Handling

1. **Try-Catch in Controllers**
   ```typescript
   try {
     const data = await service.getData();
     res.json({ success: true, data });
   } catch (error) {
     throw new DatabaseError("Failed to fetch data");
   }
   ```

2. **Async Handler Wrapper**
   ```typescript
   asyncHandler(controller.method)  // Catches promise rejections
   ```

3. **Global Error Middleware**
   ```typescript
   app.use(errorHandler);  // Formats and logs all errors
   ```

### Error Response Format

```json
{
  "success": false,
  "error": "Human-readable error message",
  "details": {  // Optional, only for validation errors
    "field": "error message"
  }
}
```

## Logging

### Log Levels

- **ERROR**: System errors, unhandled exceptions
- **WARN**: Operational warnings, validation failures
- **INFO**: Important events, HTTP requests
- **DEBUG**: Detailed diagnostic information

### Log Format

JSON format for production:
```json
{
  "timestamp": "2025-10-31T14:27:25.090Z",
  "level": "info",
  "message": "Server is running",
  "meta": {
    "port": 5000,
    "environment": "development"
  }
}
```

Pretty format for development:
```
[2025-10-31T14:27:25.090Z] INFO: Server is running {"port":5000}
```

## API Design

### Endpoint Structure

```
GET    /api/modules              # List all modules
GET    /api/modules/:id          # Get specific module
GET    /api/modules/:id/lessons  # Get module lessons
POST   /api/modules/:id/generate-content

GET    /api/lessons/:id          # Get specific lesson

GET    /api/users/:userId/progress
POST   /api/users/:userId/progress
GET    /api/users/:userId/modules/:moduleId/progress

GET    /api/users/:userId/stats
PUT    /api/users/:userId/stats

POST   /api/quiz/validate

GET    /health                    # Health check
```

### Response Format

Success:
```json
{
  "success": true,
  "data": { ... }
}
```

Error:
```json
{
  "success": false,
  "error": "Error message",
  "details": { ... }  // Optional
}
```

### Input Validation

All inputs are validated using Zod schemas:

```typescript
validate({
  body: z.object({
    name: z.string().min(1),
    age: z.number().positive()
  })
})
```

## Security

### Implemented Security Features

1. **Rate Limiting**: Prevents API abuse
2. **Input Validation**: All inputs validated with Zod
3. **Error Sanitization**: No sensitive data in error messages
4. **Helmet-Ready**: Configuration for security headers
5. **CORS**: Configurable cross-origin restrictions

### Security Best Practices

- Environment variables for secrets
- No sensitive data in logs (production)
- Structured error responses
- Graceful shutdown handling
- Trust proxy configuration for production

## Development

### Running the Application

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Type checking
npm run check

# Build for production
npm run build

# Run production build
npm start
```

### Adding a New Endpoint

1. Create controller method
2. Add route in appropriate route file
3. Add validation schema if needed
4. Test with type checking

### Adding Configuration

1. Add to schema in `server/config/index.ts`
2. Add to `.env.example`
3. Access via `config.get()`

## Production Deployment

### Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Type checking passing (`npm run check`)
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Error logging configured
- [ ] Rate limits tuned
- [ ] Security headers enabled

### Environment-Specific Configuration

Set `NODE_ENV=production` and configure:
- `DATABASE_URL`: Production database
- `SESSION_SECRET`: Strong secret key
- `LOG_LEVEL`: "warn" or "error"
- `TRUST_PROXY`: true (if behind proxy)
- `HELMET_ENABLED`: true

## Monitoring and Observability

### Health Check

```bash
GET /health
```

Returns server status and environment.

### Logs

All logs are structured JSON in production, making them easy to parse and analyze with log aggregation tools like:
- Datadog
- Splunk
- CloudWatch
- Elasticsearch

### Metrics to Monitor

- Request rate and latency
- Error rate by endpoint
- Rate limit hits
- Memory usage
- CPU usage
