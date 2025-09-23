# Overview

Marcus : by DJ is a mobile-first savings tracker application designed for young professionals. The app helps users set, track, and share multiple savings goals with friends for motivation and accountability. Built as a modern fintech-inspired web application, it provides an intuitive interface for managing personal financial objectives through goal cards, progress tracking, and social sharing features.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18 with TypeScript**: Main UI framework using functional components and hooks
- **Vite**: Build tool for fast development and optimized production builds
- **Tailwind CSS + shadcn/ui**: Component-based design system with mobile-first responsive design
- **Radix UI Primitives**: Accessible component foundation for dialogs, cards, and form elements
- **TanStack Query**: State management for asynchronous data fetching and caching
- **Wouter**: Lightweight client-side routing for navigation between pages

## Data Storage
- **Client-side MVP Storage**: Uses localStorage for goal and progress data persistence
- **Drizzle ORM**: Database abstraction layer configured for PostgreSQL (infrastructure ready)
- **Neon Database**: Serverless PostgreSQL database provider for production scaling

## Backend Architecture
- **Express.js**: RESTful API server with middleware for request handling
- **TypeScript**: Type-safe server-side development
- **Simple Storage Interface**: Abstraction layer allowing easy transition from localStorage to database
- **Health Check Endpoints**: Basic monitoring and status verification

## Component Design System
- **Mobile-First Approach**: Optimized for touch interfaces with large tap targets
- **Card-Based Layout**: Goal cards with integrated progress bars and action buttons
- **Bottom Navigation**: Tab-based mobile navigation for dashboard, goals, friends, and profile
- **Theme Support**: Light/dark mode toggle with system preference detection

## Key Features
- **Goal Management**: Create, update, and track multiple savings goals with categories
- **Progress Tracking**: Add monetary progress with visual feedback and completion celebrations
- **Social Sharing**: Generate shareable links for goals to motivate friends and family
- **Visual Progress**: Animated progress bars and currency formatting for engaging UX

# External Dependencies

## UI and Design
- **Google Fonts**: Inter font family for consistent typography
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: Pre-built accessible component library

## Database and Storage
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database queries and migrations
- **Drizzle Kit**: Database schema management and migration tools

## Development Tools
- **Vite**: Development server with hot module replacement and build optimization
- **ESBuild**: Fast JavaScript/TypeScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **TypeScript**: Static type checking across client and server code

## Deployment Platform
- **Replit**: Cloud development environment with integrated hosting
- **Replit-specific plugins**: Runtime error overlay and development cartographer tools