# Sentinel - Governance Intelligence Engine

## Overview

Sentinel is a governance analysis application that evaluates laws, policies, and regulations against a comprehensive framework of governance principles. Built by Represent Labs, the system analyzes legislative text and provides detailed assessments of how proposed or existing governance measures align with foundational principles of proper human governance.

The application features a mobile-first design with a full-stack architecture, utilizing AI-powered analysis to evaluate governance documents across 11 categories and 155 principles, producing verdicts, detailed breakdowns, and actionable proposals for representative voting.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching
- Tailwind CSS v4 with custom theming for styling
- Radix UI component library for accessible UI primitives
- shadcn/ui component system with "new-york" style preset

**Design System:**
- Dark-first color scheme with neutral base colors
- Custom color palette: Rich black background (#040707), gold accent (#EABA58), light gray text (#F4F5F6)
- Mobile-first responsive design with desktop breakpoint at 1024px
- Supports both mobile (max-width 768px) and desktop layouts with adaptive navigation
- Custom fonts: Plus Jakarta Sans, Inter (sans-serif), JetBrains Mono (monospace)

**State Management:**
- Context API via `SentinelProvider` for global application state
- Local state manages cases, settings, analysis results, and draft data
- React Query handles server data fetching, caching, and synchronization
- Toast notifications for user feedback

**Routing Structure:**
- `/` - Analyze page (new analysis creation)
- `/result` - Analysis results display
- `/principles` - Browse governance principles library
- `/principles/:id` - Individual principle details
- `/cases` - Saved analysis cases library
- `/cases/:id` - Individual case details
- `/settings` - Application settings

**Component Architecture:**
- `Layout` component provides responsive navigation (desktop sidebar, mobile bottom tabs)
- Page components organized under `client/src/pages/`
- Reusable UI components from shadcn/ui in `client/src/components/ui/`
- Custom hooks for mobile detection and toast notifications

### Backend Architecture

**Technology Stack:**
- Node.js with Express.js for the HTTP server
- TypeScript with ES modules throughout
- Drizzle ORM for database operations with PostgreSQL dialect
- Neon serverless PostgreSQL as the database provider
- OpenAI integration via Replit's AI Integrations service

**API Design:**
- RESTful API with `/api` prefix
- Endpoints:
  - `GET /api/cases` - Retrieve all saved cases
  - `GET /api/cases/:caseId` - Retrieve specific case by ID
  - `POST /api/cases` - Create new analysis case
  - `DELETE /api/cases/:caseId` - Delete case by ID
  - `POST /api/analyze` - Run governance analysis on input text

**Analysis Engine:**
- AI-powered analysis using OpenAI models via Replit AI Integrations
- System prompt instructs AI on 155 governance principles across 11 categories
- Structured JSON response with category scores, flagged principles, verdicts, and voting proposals
- Supports multiple issue types: Law, Policy, Regulation, Executive Order, Budget Decision, Other

**Data Layer:**
- Storage abstraction via `IStorage` interface
- `DbStorage` implementation for PostgreSQL operations
- Database operations use Drizzle ORM query builder
- Connection pooling via Neon serverless client

**Development Setup:**
- Vite middleware mode for HMR during development
- Express serves built static files in production
- Request logging with duration tracking
- Environment-based configuration

### Data Storage Solutions

**Database Schema:**
- `users` table (placeholder for future authentication):
  - `id` (UUID primary key)
  - `username` (unique text)
  - `password` (text)

- `cases` table (stores analysis results):
  - `id` (serial primary key)
  - `caseId` (unique text identifier)
  - `title` (text)
  - `issueType` (text: Law, Policy, etc.)
  - `tags` (text array)
  - `overallVerdict` (text: Aligned, At Risk, Violating)
  - `text` (original analyzed text)
  - `analysis` (JSONB: complete analysis result)
  - `createdAt` (timestamp)

**Data Models:**
- Zod schemas for validation via `drizzle-zod`
- TypeScript types inferred from Drizzle schema
- `InsertCase` and `Case` types for type safety
- Analysis results stored as JSONB for flexible querying

**Principles Library:**
- 155 principles hard-coded in `client/src/lib/data.ts`
- Organized into 11 categories with weights
- Each principle includes ID, name, category, description, weight, and explanation
- Principles range from P-001 to P-155 with semantic IDs

### External Dependencies

**Database:**
- Neon serverless PostgreSQL accessed via `@neondatabase/serverless`
- WebSocket support for serverless connections
- Connection string from `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations (output to `./migrations`)

**AI Services:**
- Replit AI Integrations providing OpenAI-compatible API
- Accessed via `AI_INTEGRATIONS_OPENAI_BASE_URL` and `AI_INTEGRATIONS_OPENAI_API_KEY`
- Used for governance text analysis and scoring
- No direct OpenAI account required

**UI Component Library:**
- Radix UI primitives for 30+ accessible components
- shadcn/ui configuration with custom aliases
- Lucide React for icons
- Class Variance Authority (CVA) for component variants

**Development Tools:**
- Replit-specific Vite plugins for cartographer and dev banner
- Runtime error overlay for development
- TypeScript strict mode enabled
- Path aliases for cleaner imports (`@/`, `@shared/`, `@assets/`)

**Build Process:**
- Vite builds client to `dist/public`
- esbuild bundles server to `dist/index.js` with external packages
- ESM output format throughout
- Production server runs compiled output