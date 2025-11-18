# Hope Street Health Medication Lookup Tool

## Overview

A medication information lookup web application designed for Hope Street Health Center in South Los Angeles. The tool serves 12,000 low-income patients who need accessible medication information after the clinic's EHR system and medication database subscriptions lapsed. The application provides simple, clear medication details to prevent medication errors and reduce costly ER visits.

**Primary Users:**
- Maria Rodriguez (volunteer coordinator)
- Dr. James Chen (physician)
- Low-income patients with limited English proficiency and digital literacy

**Core Purpose:**
- Enable quick medication searches via generic or brand name
- Display critical medication information in plain, accessible language
- Prevent medication errors that can lead to ER visits
- Provide mobile-responsive interface for patients using smartphones

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type safety
- Vite for fast development and optimized builds
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Framework:**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling
- Custom design system focused on accessibility and healthcare usability

**Design Principles:**
- Utility-first design prioritizing accessibility over aesthetics
- High contrast colors for vision-impaired users
- Large touch targets (minimum 44px) for mobile interaction
- Minimum 16px font size for readability
- Responsive breakpoints: mobile (320-428px), tablet (768px), desktop (1024px)
- Maximum container width of 800px for optimal readability

**State Management:**
- React Query for server data fetching and caching with infinite stale time
- Local component state for UI interactions (search input, selected medication)
- No global state management library needed due to simple data flow

### Backend Architecture

**Server Framework:**
- Express.js running on Node.js
- TypeScript for type safety across the stack
- ESM modules (type: "module")

**API Design:**
- RESTful endpoint: `GET /api/medications?q={search_query}`
- Returns JSON array of medication objects
- Supports both full medication list and filtered search results

**Data Storage:**
- In-memory storage using `MemStorage` class
- CSV file (`medications.csv`) as data source
- Medications loaded at server startup and cached in memory
- No external database required for current implementation

**Data Schema (Drizzle ORM):**
```typescript
{
  id: varchar (UUID primary key)
  genericName: text (medication generic name)
  brandNames: text[] (array of brand names)
  primaryUse: text (plain language description)
  howToTake: text (dosage instructions)
  warnings: text (important safety warnings)
  commonSideEffects: text (expected side effects)
}
```

**Search Implementation:**
- Case-insensitive fuzzy search across generic and brand names
- Real-time search triggered on input change
- Debouncing handled by React Query's built-in caching

### Data Layer

**Current Implementation:**
- CSV parsing using `csv-parse` library
- Zod schema validation via `drizzle-zod`
- Data transformation from CSV to typed TypeScript objects

**Database Configuration (PostgreSQL - Prepared):**
- Drizzle Kit configured for PostgreSQL migrations
- Schema defined in `shared/schema.ts`
- Neon Database serverless driver integrated
- Database can be provisioned by adding `DATABASE_URL` environment variable
- Migration path: `./migrations`

**Rationale for In-Memory Storage:**
- Simplifies deployment for small dataset
- Eliminates database hosting costs
- Sufficient performance for read-only medication lookup
- Easy migration path to PostgreSQL when scale requires it

### Accessibility Considerations

**WCAG Compliance Targets:**
- High contrast text colors (#1A1A1A on #FFFFFF)
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Screen reader compatibility

**Mobile-First Approach:**
- Touch-friendly interface (minimum 44px touch targets)
- No horizontal scrolling
- Readable text without zoom (16px minimum)
- Optimized for low-bandwidth connections

### Build and Deployment

**Development:**
- Vite dev server with HMR
- TSX for TypeScript execution
- Replit-specific plugins for error overlay and development banners

**Production Build:**
- Frontend: Vite builds to `dist/public`
- Backend: ESBuild bundles Express server to `dist/index.js`
- Single Node.js process serves both static files and API
- Assets served via Vite's static file serving in production

**Environment:**
- `NODE_ENV` determines development vs production mode
- Optional `DATABASE_URL` for PostgreSQL connection
- Vite serves static files in development, Express in production

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **shadcn/ui**: Pre-styled components built on Radix UI
- **Lucide React**: Icon library for search, warning, and alert icons

### Data Processing
- **csv-parse**: CSV file parsing for medication data import
- **Zod**: Runtime type validation and schema definition
- **drizzle-zod**: Bridge between Drizzle ORM and Zod schemas

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variant management
- **clsx** + **tailwind-merge**: Conditional className utilities

### Database (Optional)
- **Drizzle ORM**: Type-safe SQL query builder
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon
- **PostgreSQL**: Production database option (not currently active)

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **Vite**: Frontend build tool and dev server
- **ESBuild**: Backend bundler for production
- **TSX**: TypeScript execution for development server

### Session Management
- **connect-pg-simple**: PostgreSQL session store (prepared for future use)
- Express session middleware integration ready

### Query Management
- **@tanstack/react-query**: Server state management, caching, and data fetching
- Configured with infinite stale time for medication data

### Routing
- **Wouter**: Lightweight client-side routing library
- Minimal overhead compared to React Router

### Design System Assets
- Custom CSS variables for healthcare-focused color palette
- System font stack for cross-platform consistency
- Custom Tailwind configuration with extended color tokens