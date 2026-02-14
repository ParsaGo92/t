# کوییز علوم نهم (9th Grade Science Quiz)

## Overview

This is an interactive Persian/Farsi educational quiz application for 9th-grade students, focusing on Chapter 7: "Fossils and Earth's Past" (فسیل‌ها و گذشتهٔ زمین). The application presents multiple-choice questions with anti-cheating mechanisms, progress tracking, and a leaderboard system.

The project appears to be in transition - it has both a simple Python static file server and a more complex Node.js/Express setup with database integration, suggesting an evolution from a static frontend to a full-stack application.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology**: Vanilla HTML/CSS/JavaScript with RTL (right-to-left) support for Persian language
- **UI Components**: Custom SVG icons defined inline, progress indicators, and quiz navigation
- **Styling**: Custom CSS with local Persian font (Vazirmatn) loaded via @font-face
- **State Management**: Client-side JavaScript managing quiz state (current question index, answers array, locked state, user name, timing)

### Backend Architecture
- **Primary Server**: Node.js with Express (TypeScript-based, located in `server/` directory)
- **Build Tool**: Vite for frontend bundling, esbuild for server bundling
- **Alternative Server**: Simple Python HTTP server (`serve.py`) for static file serving during development

### Data Storage
- **ORM**: Drizzle ORM for database operations
- **Database**: Neon PostgreSQL (serverless) via `@neondatabase/serverless`
- **Session Storage**: PostgreSQL-backed sessions via `connect-pg-simple`

### Anti-Cheating System
- Browser fingerprinting using user agent, screen size, timezone, hardware info
- localStorage-based tracking to prevent repeated attempts
- Hash-based fingerprint generation for device identification

### UI Component Library
- Radix UI primitives for accessible components (dialogs, menus, forms, etc.)
- Class Variance Authority (CVA) for component variants
- React Hook Form with resolvers for form validation
- TanStack Query for server state management

## External Dependencies

### Database & Backend Services
- **Neon Database**: Serverless PostgreSQL (`@neondatabase/serverless`)
- **Drizzle Kit**: Database schema management and migrations

### Frontend Libraries
- **Radix UI**: Complete suite of accessible UI primitives (accordion, dialog, dropdown, tabs, tooltips, etc.)
- **TanStack Query**: Data fetching and caching
- **date-fns**: Date manipulation utilities
- **cmdk**: Command palette component

### Development & Build Tools
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type checking via `tsx` runtime
- **esbuild**: Server-side bundling

### Static Assets
- Local Vazirmatn font files (Persian typography)
- Character images for quiz interface
- Deployment configured for Vercel (static site mode)