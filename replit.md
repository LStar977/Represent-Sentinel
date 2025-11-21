# Sentinel - Governance Analysis Application

## Overview
Sentinel is a governance text analysis application that evaluates laws, policies, regulations, and other governance documents against a comprehensive framework of 155 principles across 11 categories establishing the moral and philosophical foundations for legitimate governance.

## Current State
The application is fully functional with the following features:
- **AI-powered Analysis**: OpenAI-powered governance text evaluation
- **Case Management**: Save, view, and delete analyses with full details
- **Principle Framework**: 155 principles across 11 categories with customizable selection
- **Payment System**: Stripe integration with monthly subscriptions and one-time purchases
- **Admin Dashboard**: Admin panel for payment configuration + Analytics page showing user metrics
- **Settings Management**: Persistent settings with localStorage (organization name, jurisdiction, engine weights, preferences)
- **Verdict Customization**: Toggle between detailed (Aligned/At Risk/Violating) and simplified (Pass/Fail) verdicts
- **Mobile-first Design**: Fully responsive dark theme UI with Radix UI components
- **PostgreSQL Database**: Drizzle ORM with full schema management

## Recent Updates (November 21, 2025)
- **Engine Weights**: Implemented functional engine weights that persist to localStorage and are sent to the AI during analysis
- **Settings Persistence**: All user settings (weights, organization name, jurisdiction, preferences) now persist via localStorage
- **Save Buttons**: Added separate save buttons for profile settings and engine weights
- **Simplified Verdicts**: Toggle between Pass/Fail labels and detailed verdict categories
- **Mutually Exclusive Toggles**: Simplified Verdicts and Detailed Breakdown automatically disable each other
- **Organization Name Default**: Automatically initializes with user email on first login
- **Subscription Verification**: Added endpoint to verify Stripe subscriptions and auto-update paid status
- **Admin Analytics**: New analytics page showing total users, total analyses, active subscriptions, and full user directory with emails

## Architecture
- **Frontend**: React + TypeScript with Wouter routing
- **UI Components**: Radix UI + TailwindCSS with dark theme
- **Backend**: Express.js with Replit Auth
- **Database**: PostgreSQL with Drizzle ORM (auto-migrations with `npm run db:push`)
- **Payment**: Stripe for subscriptions and one-time payments
- **AI**: OpenAI API for governance analysis

## Feature Breakdown

### Analysis Engine
- Takes customizable engine weights that influence AI sensitivity
- Analyzes text against 155 governance principles
- Returns verdict (Aligned/At Risk/Violating), category scores, flagged principles, reasoning
- Stores complete analysis history in database

### Payment System
- **Monthly Subscription**: Recurring monthly charges
- **One-Time Purchase**: 5 analyses for $4.99 (configurable)
- **Admin Controls**: Set prices, enable/disable payments, configure analysis limits
- **Webhook Integration**: Stripe webhooks automatically mark users as paid on successful payment

### User Settings (Persistent)
- Organization Name (defaults to email)
- Default Jurisdiction (US, Canada, EU, Global)
- Engine Category Weights (affects analysis sensitivity)
- Detailed Breakdown toggle (show/hide granular principle scores)
- Simplified Verdicts toggle (Pass/Fail vs detailed verdicts)

### Admin Dashboard
- Payment settings configuration (prices, enable/disable)
- Analytics page (requires admin role)
- Claim admin status (first user to sign up becomes admin)

## Database Schema
- **users**: Replit Auth integration with isPaid, isAdmin, stripeCustomerId, selectedPrinciples
- **cases**: Stores analysis results with full details (title, verdict, tags, analysis JSON)
- **payment_settings**: Admin pricing and configuration
- **sessions**: Replit Auth session management

## Tech Stack
- React 18 + TypeScript
- Express.js + Replit Auth
- PostgreSQL + Drizzle ORM
- TailwindCSS + Radix UI
- Wouter (lightweight routing)
- OpenAI API
- Stripe API
- React Hook Form + Zod validation

## Setup Notes
- Database auto-creates on first run with `npm run db:push`
- Stripe keys stored as secrets (STRIPE_SECRET_KEY, VITE_STRIPE_PUBLIC_KEY)
- OpenAI API integration handles analysis logic
- Settings persist in browser localStorage for seamless UX
