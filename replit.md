# ToneSnap - Music Theory Learning Platform

## Overview

ToneSnap is an interactive music theory learning application that helps users master musical concepts through gamified, bite-sized lessons. The platform features progressive learning modules covering intervals, chords, scales, and rhythm, with interactive exercises, quizzes, and real-time progress tracking. Built with a focus on accessibility and engaging user experience, ToneSnap draws design inspiration from education apps like Duolingo and Imprint while maintaining a clean, modern interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (alternative to React Router)

**UI Component Strategy**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component library ("new-york" style) for consistent design system
- Tailwind CSS for utility-first styling with custom design tokens
- Custom CSS variables for theme management (light/dark modes)

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and background refetching
- React Context API for global application state (theme, language)
- Local component state for UI interactions

**Design System**
- Typography: Inter for interface text, Instrument Serif for music terminology
- Color system: HSL-based with CSS custom properties for dynamic theming
- Spacing system: Tailwind's standard spacing scale (2, 4, 6, 8, 12, 16, 24)
- Border radius: Softer, organic approach (1rem base, up to 2rem for larger elements)
- Responsive breakpoints: Mobile-first with md (768px) and lg breakpoints

**Internationalization**
- Custom i18n implementation with English and Spanish translations
- Context-based language switching with localStorage persistence
- Translation keys organized by feature area

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API layer
- Custom middleware for request logging and JSON parsing
- Development mode integrates with Vite middleware for SSR-like experience

**API Design Pattern**
- RESTful endpoints following resource-based conventions
- `/api/modules` - Module listing and details
- `/api/modules/:id/lessons` - Nested lesson resources
- `/api/users/:id/progress` - User progress tracking
- Consistent error handling with appropriate HTTP status codes

**Storage Strategy**
- In-memory storage implementation (MemStorage class) for development
- Interface-based design (IStorage) allows easy swapping to database backend
- Default seed data for modules initialized on startup

**Content Generation**
- OpenAI integration via Replit AI Integrations service
- Automated lesson content generation for modules without existing lessons
- Structured prompts for consistent educational content (concepts, quizzes, exercises)
- GPT-5 model specified for content generation tasks

### Data Storage Solutions

**Database Schema (Drizzle ORM)**
- PostgreSQL as target database (via Neon serverless driver)
- Drizzle ORM for type-safe database queries and migrations
- Schema validation using Drizzle-Zod for runtime type checking

**Core Tables**
- `users` - User profiles with OAuth integration fields (email, displayName, photoURL)
- `modules` - Learning modules with categorization and difficulty levels
- `lessons` - Individual lessons with type discrimination (concept/quiz/exercise) and JSONB data storage
- `user_progress` - Completion tracking per lesson with scores and timestamps
- `user_stats` - Aggregated user statistics (streak, XP, completion rates)

**Schema Approach**
- UUID primary keys using PostgreSQL's `gen_random_uuid()`
- JSONB columns for flexible, unstructured data (lesson configurations, quiz questions)
- Timestamp fields for temporal tracking (completed_at, last_activity_date)
- No foreign key constraints defined in current schema (application-level integrity)

**Current State vs. Production Ready**
- Development uses in-memory storage for rapid iteration
- Production path prepared with Drizzle configuration and schema definitions
- Migration system configured but storage layer still needs database connection activation

### External Dependencies

**AI & Content Services**
- Replit AI Integrations (OpenAI-compatible API) for automated lesson content generation
- No direct OpenAI API key required - uses Replit's managed service
- Environment variables: `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`

**Database & Infrastructure**
- Neon Serverless PostgreSQL for production database hosting
- Connection via `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations and database push operations

**UI Component Libraries**
- Radix UI suite for 25+ accessible primitive components
- React Hook Form with Zod resolvers for form validation
- Embla Carousel for touch-friendly content carousels
- React Icons (Simple Icons) for brand iconography

**Development Tools**
- Replit-specific plugins: runtime error overlay, cartographer (dev mode navigation), dev banner
- TypeScript for compile-time type checking
- ESBuild for production server bundling

**Styling & Design**
- Tailwind CSS with PostCSS and Autoprefixer
- Google Fonts integration (Inter, Instrument Serif)
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional class composition

**Session & State**
- connect-pg-simple for PostgreSQL-backed session storage (configured but not actively used)
- LocalStorage for client-side theme and language preferences
- date-fns for date manipulation and formatting