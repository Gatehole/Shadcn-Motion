# ShadowSpend

## Overview

ShadowSpend is a crypto-to-virtual-card platform that enables users to create instant virtual cards funded by cryptocurrency. The application emphasizes privacy, non-custodial flows, and compliance options. Users can generate disposable virtual cards without KYC for low-value transactions, with optional verified identity for higher limits. Cards work with Apple/Google Pay and are accepted at merchants in 180+ countries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Typography**: JetBrains Mono (monospace) for technical credibility
- **Theme**: Dark mode by default, designed for crypto/fintech aesthetic

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **Build Tool**: esbuild for production bundling, Vite for development
- **API Style**: REST endpoints under `/api/*`

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client/server)
- **Current Storage**: In-memory storage implementation (`MemStorage`) with interface ready for PostgreSQL migration
- **Migrations**: Drizzle Kit manages database migrations in `./migrations`

### Project Structure
```
├── client/          # React frontend
│   └── src/
│       ├── components/ui/  # shadcn/ui components
│       ├── pages/          # Route pages
│       ├── hooks/          # Custom React hooks
│       └── lib/            # Utilities and query client
├── server/          # Express backend
├── shared/          # Shared types and schemas
└── attached_assets/ # Static content/copy
```

### Build & Development
- Development: Vite dev server with HMR, proxied through Express
- Production: Vite builds to `dist/public`, esbuild bundles server to `dist/index.cjs`
- Path aliases: `@/*` maps to `client/src/*`, `@shared/*` maps to `shared/*`

## External Dependencies

### Database
- PostgreSQL (configured via `DATABASE_URL` environment variable)
- Drizzle ORM for type-safe queries
- connect-pg-simple for session storage

### UI Components
- Radix UI primitives (accordion, dialog, dropdown, tabs, etc.)
- Embla Carousel for carousel functionality
- Recharts for data visualization
- Vaul for drawer components

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- drizzle-zod for database schema to Zod conversion

### Development Tools
- Replit-specific Vite plugins (error overlay, cartographer, dev banner)
- TypeScript with strict mode
- PostCSS with Tailwind and Autoprefixer

## Recent Changes

### December 31, 2025
- Created complete ShadowSpend marketing website landing page
- Implemented all sections: Navigation, Hero, Features, How It Works, Benefits, Pricing, FAQ, CTA, Footer
- Added Framer Motion animations for smooth UI transitions
- Configured SEO meta tags (title, description, Open Graph, Twitter cards)
- Newsletter subscription API endpoint with in-memory storage
- Dark theme with JetBrains Mono font throughout
- Comprehensive data-testid attributes for all interactive elements
- Responsive design with mobile navigation menu
- **Updated to Privacy-First KYC Bridge messaging**:
  - Removed traditional KYC approach, replaced with "selective disclosure" verification
  - New features: Selective Disclosure, Zero-Knowledge Attestations, Verifiable Identity Tokens
  - Pricing tiers: Basic (no verification), Standard (selective disclosure), Enterprise (multi-attestor)
  - Updated FAQ with privacy-focused questions
  - Tagline: "Privacy when you want it. Compliance when you need it."