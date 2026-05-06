# ROQIT Fleet Management Platform

## Overview

This is a full-stack web application for ROQIT, a fleet management and asset intelligence platform. The application is built with a modern React frontend using TypeScript, shadcn/ui components, and Tailwind CSS, backed by an Express.js server with PostgreSQL database integration using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Bundler**: Vite for development and production builds
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and dark mode support
- **Theme System**: Custom React Context for light/dark mode with localStorage persistence
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: In-memory storage (development) with PostgreSQL session store capability
- **API Design**: RESTful endpoints with JSON responses

### Database Schema
The application uses Drizzle ORM with PostgreSQL dialect, featuring:
- **Users table**: Basic user authentication with username/password
- **Contact Submissions table**: Contact form data storage
- **Shared schema**: Type-safe database schemas using Drizzle and Zod

## Key Components

### Frontend Components
1. **Page Components**: Home, About, News, Contact, Privacy, and 404 pages
2. **Layout Components**: Navigation with theme toggle, Footer with responsive design and scroll-to-top navigation
3. **Business Components**: 
   - Hero section with call-to-action and dashboard background
   - Benefits showcase
   - Dashboard preview mockups
   - Solutions overview with green sustainability imagery
   - Platform feature matrix
   - Analytics showcase with transparent dashboard background
   - Sustainability metrics
   - Testimonials
   - Contact form with validation
4. **UI Components**: Complete shadcn/ui component library
5. **Theme Components**: Dark/Light mode toggle with system preference detection

### Backend Components
1. **Routes**: Contact form submission and retrieval endpoints
2. **Storage Layer**: Abstracted storage interface with in-memory implementation
3. **Middleware**: Request logging, error handling, and development tooling
4. **Development Tools**: Vite integration for hot module replacement

## Data Flow

### Contact Form Submission
1. User fills out contact form on frontend
2. Form data validated using React Hook Form + Zod
3. TanStack Query mutation sends POST request to `/api/contact`
4. Backend validates data using shared Zod schema
5. Data stored in PostgreSQL via Drizzle ORM
6. Success/error response sent back to frontend
7. UI updates with toast notification

### Page Navigation
1. Wouter handles client-side routing
2. React components render based on current route
3. Navigation component tracks active route state
4. 404 page displays for unmatched routes

## External Dependencies

### Frontend Dependencies
- **Radix UI**: Accessible UI primitives for components
- **Lucide React**: Icon library for consistent iconography
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation and schema definition
- **Tailwind CSS**: Utility-first CSS framework
- **Date-fns**: Date manipulation utilities

### Backend Dependencies
- **Drizzle ORM**: Type-safe database operations
- **Neon Database**: Serverless PostgreSQL driver
- **Connect PG Simple**: PostgreSQL session store
- **Zod**: Shared validation schemas

### Development Dependencies
- **Vite**: Development server and build tooling
- **TypeScript**: Type checking and compilation
- **ESBuild**: Backend bundling for production
- **Replit Plugins**: Development environment integration

## Deployment Strategy

### Development Mode
- Vite dev server serves frontend with HMR
- Express server runs with tsx for TypeScript execution
- In-memory storage for rapid development iteration
- Replit-specific tooling for cloud development

### Production Build
1. **Frontend**: Vite builds optimized static assets
2. **Backend**: ESBuild bundles server code for Node.js
3. **Database**: Drizzle migrations manage schema changes
4. **Environment**: Production mode disables development middleware

### Database Management
- **Schema Definition**: Centralized in `shared/schema.ts`
- **Migrations**: Generated in `migrations/` directory
- **Configuration**: Environment-based database URL
- **Type Safety**: Drizzle provides compile-time type checking

### Environment Configuration
- **Development**: Local database with development tooling
- **Production**: Environment variables for database connection
- **Build Process**: Separate frontend and backend compilation
- **Static Assets**: Served from Express in production mode

## Recent Changes

### May 1, 2026 (update 2)
- **Solutions Page**: Created full `/solutions` page with hero, two live deployment sections (Fleet Operations & Rail Logistics/RailParcel), three expanding sectors (Construction & Infrastructure, Energy & Utilities, Heavy Industry), and a dark CTA section
- **Navigation**: Added "Solutions" link to desktop nav (with active state highlighting) and mobile menu, positioned between About Us and News
- **Content source**: Solutions content ported from separate ROQIT Asset project (Indian Railways RailParcel live since Feb 2026, mobility-as-a-service fleet operator)

### May 1, 2026
- **Feature Cards Section**: Added new `FeaturesSection` component to homepage with 4 capability cards — Track Everything, AI-Powered Insights, Seamless Integrations, and Built for Sustainability — with gradient icons and highlight bullet points
- **Testimonials Revamp**: Replaced single testimonial block with a 4-card grid featuring star ratings, gradient avatar initials, and hover animations (Jonathan Barkl, Meera Krishnamurthy, Rahul Sehgal, Ananya Patel)
- **CTA Section**: Added new `CtaSection` component with dark gradient background, dual CTAs (Book a Demo + Contact Sales), 3 key stats, and live dashboard preview with browser chrome decoration
- **Homepage Layout**: Updated `home.tsx` to include FeaturesSection (after hero), Testimonials and CtaSection (after AnalyticsShowcase) before ContactSection
- **Leadership Team Update**: Replaced "Pavan Chavali / CEO & Founder" with "Anthony Daniels / CBO" on About page (gradient avatar initials used in place of photo)

### November 11, 2025
- **Real Press Coverage Integration**: Integrated 6 authentic press articles from major publications (Economic Times, Times of India, ET Auto, Autocar Pro, Investment Guru India, Motoring Trends)
- **Publication Logo Display**: Added official publication logos to each news card for instant brand recognition
- **Enhanced News Cards**: Implemented hover effects that expand article previews, scale cards, and show gradient overlays for better user engagement
- **Date-Based Sorting**: Articles automatically sort by date from newest to oldest (Times of India Oct 10 appears first, followed by Oct 9 articles)
- **External Article Links**: All news cards now link to actual published articles with proper target="_blank" and security attributes
- **Improved UX**: "Read more" text now includes publication name (e.g., "Read full article on Autocar Pro") for clarity
- **News Banner Update**: Updated homepage banner to reflect latest actual press coverage headline

### October 15, 2025
- **News Section**: Created new News page (`/news`) with grid layout showcasing company updates, industry news, and product announcements
- **News Navigation**: Added News link to main navigation bar (desktop and mobile) positioned between About Us and Contact
- **News Banner**: Added dismissible news banner on homepage displaying latest news headline with "Read More" link to news page
- **Footer Enhancement**: Updated footer Quick Links to include News section with improved scroll-to-top functionality
- **Footer Navigation Fix**: Implemented smart scroll-to-top behavior that detects current page and scrolls instantly when clicking footer link for current page
- **Newsletter Subscription**: Added newsletter signup form on News page for users to stay updated

### July 31, 2025
- **Dark Mode Implementation**: Added comprehensive dark mode support throughout the website
- **Theme Toggle**: Implemented theme toggle button in navigation with system preference detection
- **ROQIT Branding**: Integrated authentic ROQIT logos across navigation, footer, and dashboard components
- **Hero Background**: Applied high-resolution ETO dashboard as subtle background with 40% opacity
- **Analytics Showcase**: Created new section with transparent dashboard background for visual depth
- **Green Imagery**: Updated Compliance & Carbon Accounting section with environmental sustainability imagery
- **Hero Spacing**: Fixed spacing issue in hero statement between "intelligence" and "starts"

The application follows a modern full-stack architecture with strong type safety, component reusability, dark mode theming, and scalable data management patterns. The modular design allows for easy feature extension and maintenance.