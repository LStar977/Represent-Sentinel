# Sentinel - Governance Analysis Application

## Overview
Sentinel is a governance text analysis application that evaluates laws, policies, regulations, and other governance documents against a comprehensive framework of 155 principles across 11 categories establishing the moral and philosophical foundations for legitimate governance.

## Current State
The application is fully functional with the following features:
- AI-powered governance text analysis using OpenAI
- Case management (save, view, delete analyses)
- Principle browsing and filtering
- Mobile-first responsive design with dark theme
- PostgreSQL database with Drizzle ORM

## Recent Updates
- **November 20, 2025**: User declined to add payment processing at this time. Stripe integration was dismissed.

## Architecture
- **Frontend**: React with Wouter routing, Radix UI components, TailwindCSS
- **Backend**: Express.js server with API routes
- **Database**: PostgreSQL with Drizzle ORM
- **AI Integration**: OpenAI API for governance analysis

## Integration Notes
- **Stripe Integration**: The Stripe connector integration was offered but dismissed by the user. If payment processing is needed in the future, the user can either:
  - Set up the Replit Stripe integration (connector:ccfg_stripe_01K611P4YQR0SZM11XFRQJC44Y)
  - Provide their own Stripe API keys to be stored as secrets
  - Use an alternative payment service

## Tech Stack
- React + TypeScript
- Express.js
- PostgreSQL + Drizzle ORM
- OpenAI API
- Radix UI + TailwindCSS
- Wouter (routing)
