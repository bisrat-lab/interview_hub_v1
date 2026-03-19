# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Interview Hub is a Next.js 15 application for managing technical interview questions, code challenges, and blog posts. It features role-based access control, code execution capabilities, and comprehensive content management.

## Development Commands

```bash
# Development
npm run dev              # Start dev server with Turbopack
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Development server runs on http://localhost:3000
```

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Database**: MongoDB with Mongoose
- **Authentication**: Clerk (role-based: admin/user)
- **Form Validation**: React Hook Form + Zod
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Code Editor**: Monaco Editor
- **Code Execution**: Piston API (emkc.org)
- **File Storage**: Firebase Storage
- **Design System**: "Code Canvas" - Modern glassmorphism with emerald/teal gradients

## Design System - "Code Canvas"

The application uses a comprehensive design system called "Code Canvas" with consistent styling patterns across all pages.

### Color Palette

**Primary Theme (Emerald/Teal)**:
- Used for language-specific pages and primary actions
- Gradient: `gradient-primary` (emerald → teal → cyan)
- Hover states: `hover:text-primary`, `hover:bg-primary/5`

**Secondary Theme (Electric Blue)**:
- Used for role-based pages and secondary actions
- Gradient: `gradient-secondary` (blue → electric blue → cyan)
- Hover states: `hover:text-secondary`, `hover:bg-secondary/5`

**Accent Colors**:
- `accent` - Cyan for highlights and accents
- Works with both primary and secondary themes

**Neutral Colors**:
- `text-foreground` - Default text (auto-adjusts for dark/light mode)
- `text-muted-foreground` - Subtitles, descriptions, metadata
- `bg-background` - Page background
- `border` - Default border color

### UI Patterns

#### 1. Glassmorphism Cards

Standard card pattern used throughout the app:

```tsx
<div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden">
  <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
  <div className="relative z-10">
    {/* Content */}
  </div>
</div>
```

**Key Features**:
- `glass` - Semi-transparent background with backdrop blur
- `rounded-2xl` - Consistent border radius (16px)
- Lift animation on hover (`-translate-y-2`)
- Gradient overlay at 5% opacity on hover

#### 2. Multi-Layer Gradient Borders

Professional border pattern for emphasis:

```tsx
<div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 group-hover:from-primary/60 group-hover:via-primary/40 group-hover:to-accent/60 transition-all duration-500 h-full shadow-sm group-hover:shadow-xl">
  <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
    {/* Inner shadow for depth */}
    <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

    {/* Gradient overlay */}
    <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

    {/* Glow effect */}
    <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 -z-10" />

    {/* Content */}
    <div className="relative z-10">
      {/* Your content */}
    </div>
  </div>
</div>
```

**Layers** (outer to inner):
1. Gradient border container (2px padding technique)
2. Inner card with glassmorphism
3. Inner shadow (depth effect)
4. Gradient overlay (color tint)
5. Glow halo (blur effect behind card)
6. Content layer

#### 3. Sticky Navbar with Backdrop Blur

Navigation pattern used in `components/NavBar/Navbar.tsx`:

```tsx
<nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
  {/* Content */}
</nav>
```

**Features**:
- Always visible while scrolling
- Frosted glass effect with backdrop blur
- Semi-transparent background (95% opacity)
- Fallback for browsers without backdrop-filter support

#### 4. Hero Sections

Pattern for category pages:

```tsx
<section className="relative overflow-hidden border-b border-border">
  {/* Background Elements */}
  <div className="absolute inset-0 code-pattern opacity-30" />
  <div className="absolute inset-0 noise-overlay" />
  <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

  <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
    {/* Badge, Title, Description, Stats */}
  </div>
</section>
```

**Elements**:
- Code pattern background
- Floating gradient orbs
- Noise texture overlay
- Stats with gradient numbers
- Badge with icon

#### 5. Professional Badges

Badge pattern for metadata and status:

```tsx
{/* Popular Badge */}
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-500/90 backdrop-blur-sm text-white text-xs font-semibold shadow-lg">
  <Star className="w-3 h-3 fill-white" />
  Popular
</span>

{/* Views Badge */}
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass border border-border/50 text-xs font-medium text-foreground">
  <Eye className="w-3 h-3" />
  {formatViews(views)}
</span>
```

**Badge Types**:
- Popular: Yellow with star icon
- Trending: Red with flame icon
- Views: Glass with eye icon
- Question count: Primary color with code icon

### Typography

**Headings**:
- `text-display` - Extra large display text (hero sections)
- `text-2xl font-bold` - Page titles
- `text-xl font-semibold` - Card titles
- `text-sm font-medium` - Labels and buttons

**Body Text**:
- `text-base` - Standard body text
- `text-sm` - Descriptions
- `text-xs` - Metadata and captions

**Gradient Text**:
```tsx
<h1 className="gradient-text">Your Text</h1>
```
Applies primary/secondary gradient to text

### Animations

**Standard Transitions**:
- Fast (200ms): Hover states, color changes
- Medium (300ms): Transforms, lifts, fades
- Slow (500ms): Gradients, complex animations

**Common Animations**:
- `animate-fade-in-up` - Slides in from bottom
- `animate-scale-in` - Scales from 95% to 100%
- `animate-float` - Gentle floating motion
- `group-hover:scale-110` - Icon/image scale on card hover
- `group-hover:-translate-y-2` - Card lift on hover

### Responsive Design

**Breakpoints** (Tailwind defaults):
- `sm:` - 640px and up (mobile landscape)
- `md:` - 768px and up (tablets)
- `lg:` - 1024px and up (desktop)
- `xl:` - 1280px and up (large desktop)

**Grid Patterns**:
- Mobile: 1-2 columns
- Tablet: 2-3 columns
- Desktop: 3-4 columns

### Dark Mode Support

All colors use CSS variables that automatically adapt:
- `bg-background` - Auto-switches between light/dark
- `text-foreground` - Auto-adjusts text color
- `border-border` - Auto-adjusts border color
- Gradients remain consistent in both modes

### Component Library

**Key Components**:
- `components/NavBar/Navbar.tsx` - Navigation with glassmorphism dropdowns
- `components/InterviewCard.tsx` - Language-specific category cards
- `components/ProfessionsCard.tsx` - Role-based category cards
- `components/ui/*` - Radix UI primitives (buttons, inputs, etc.)
- `components/ThemeToggle.tsx` - Dark/light mode toggle

## Architecture Overview

### Route Structure

The app uses Next.js 15 App Router with route groups:

- `app/(root)/*` - Public and authenticated user routes
  - `/` - Landing page
  - `/interview/*` - Interview questions (by language, by profession)
  - `/code-challenge` - Coding challenges with live execution
  - `/blog/*` - Blog posts
  - `/hub` - User contribution hub

- `app/(auth)/*` - Authentication routes (Clerk)
  - `/sign-in` - Sign in page
  - `/sign-up` - Sign up page

- `app/admin/*` - Admin dashboard (protected)
  - `/admin` - Dashboard overview
  - `/admin/interview` - Manage interview questions
  - `/admin/blog` - Manage blog posts
  - `/admin/users` - User management
  - `/admin/posts` - User-submitted questions

### Authentication & Authorization

**Clerk Integration**:
- User authentication handled by Clerk
- User role stored in `sessionClaims.role` (admin/user)
- MongoDB user ID stored in `sessionClaims.userMongoId`

**Access Control**:
- `middleware.ts` protects routes based on role
- Admin routes (`/admin/*`) require `role === "admin"`
- Use `getCurrentUserRole()` from `lib/clerk/getCurentRole.ts` to get user context

**Important**: Admin access is checked in middleware using `sessionClaims.role`, not the database role field.

### Database Models

All models are in `lib/models/`:

- `user.model.ts` - User profile (linked to Clerk via `clerkId`)
- `InterviewQuestion.model.ts` - Admin-created interview questions
- `professionQuestion.model.ts` - Role-specific interview questions
- `userQuestion.model.ts` - User-submitted questions
- `blog.model.ts` - Blog posts
- `comment.model.ts` - Comments on content
- `like.model.ts` - Likes tracking

**Database Connection**:
- Connection managed by `lib/mongoDb/mongoose.ts`
- Uses connection caching for serverless optimization
- Database name: `interview_hub`
- Always call `connectToDatabase()` before database operations

### Server Actions

Server actions follow the pattern of being in `lib/` subdirectories:

- `lib/action/` - General actions (executeCode, updateLike, user)
- `lib/admin/actions/` - Admin-specific actions (interview, profession, blog, userPost)
- `lib/user/action/` - User-specific actions (userPost)

All server actions should be marked with `"use server"` directive.

### Validation

Form validation schemas are in `lib/validations.ts`:
- `questionSchema` - For admin interview questions
- `userQuestionSchema` - For user-submitted questions
- `blogSchema` - For blog posts

All schemas use Zod for type-safe validation.

### Code Execution Feature

The `/code-challenge` page allows users to write and test code:

- **Editor**: Monaco Editor with syntax highlighting
- **Languages**: JavaScript, TypeScript, Python, Java, C#, PHP
- **Execution**: `lib/action/executeCode.ts` uses Piston API
- **Rate Limiting**: 1-second delay between test case executions
- **Test Cases**: Wraps user code with function calls and validates output
- **Language Versions**: Defined in `constants/index.ts` (`LANGUAGE_VERSIONS`)

**Important**: Rate limits are enforced by Piston API. Handle 429 errors gracefully.

### AI Job Prep Feature

The `/ai/job-prep` feature provides AI-powered personalized interview preparation:

- **AI Service**: OpenAI (gpt-4o-mini model - cost-efficient)
- **Input**: Job description (required), resume text (optional), job role, years of experience
- **Text-Only**: Users paste resume text (no file upload)
- **Authentication**: All authenticated users (future: premium/subscription feature)
- **Session Storage**: All preparations saved to database with history

**Generated Content**:
1. **Extracted Skills** - 8-12 key skills from job description
2. **Interview Questions** - 12-15 targeted questions with answers
3. **Coding Challenges** - 3-4 practical coding tasks
4. **Skill Gap Analysis** - Comparison of resume vs job requirements
5. **Preparation Roadmap** - 5-7 day preparation plan
6. **Resume Questions** - 5-8 questions about projects (if resume provided)

**Key Files**:
- `lib/ai/openaiService.ts` - OpenAI integration with retry logic
- `lib/ai/parseResume.ts` - Resume text parser
- `lib/ai/jobPrep.ts` - Main server action for generation
- `lib/models/jobPrep.model.ts` - Database model
- `app/(root)/ai/job-prep/*` - Route pages

**OpenAI Service Features**:
- JSON mode for structured output
- Automatic retry with exponential backoff
- Safe JSON parsing with fallback cleaning
- Error handling for rate limits and auth issues

**Important**: Requires `OPENAI_API_KEY` environment variable.

**Pricing**: Using gpt-4o-mini (~$0.15 per 1M input tokens, ~$0.60 per 1M output tokens).

### Constants & Configuration

`constants/index.ts` contains:
- `tech` - Technology categories for language-specific questions
- `professions` - Profession categories for role-based questions
- `LANGUAGE_VERSIONS` - Supported languages for code execution
- `CODE_SNIPPETS` - Default starter code per language
- `CodeChallengeData` - Coding challenge problems with test cases

## Environment Variables

Required variables (see `.env.local`):

```bash
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SECRET=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# MongoDB
MONGODB_URL=

# Firebase (for image uploads)
NEXT_PUBLIC_FIREBASE_API_KEY=

# OpenAI (for AI Job Prep feature)
OPENAI_API_KEY=
```

## Key Patterns

### Path Aliases

Use `@/*` for imports (configured in `tsconfig.json`):
```typescript
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
```

### Server Components

Most pages are server components by default in Next.js 15. Use `"use client"` directive only when needed for:
- Interactive components (forms, buttons with onClick)
- Hooks (useState, useEffect, etc.)
- Browser APIs

### Clerk Webhook Integration

`app/api/webhooks/clerk/route.ts` syncs Clerk users to MongoDB. Uses Svix for webhook verification.

## Common Workflows

### Adding Interview Questions

1. Admin creates question via `/admin/interview/new`
2. Form validated with `questionSchema`
3. Server action in `lib/admin/actions/interview.ts`
4. Stored in appropriate model (InterviewQuestion or ProfessionQuestion)

### Code Challenge Flow

1. User selects problem from `CodeChallengeData`
2. Writes code in Monaco Editor
3. Submits → `executeCode` wraps code with test cases
4. Results displayed showing pass/fail per test case

### Role Management

Users are assigned roles during Clerk webhook processing. To change a user's role:
1. Update role in Clerk dashboard (publicMetadata)
2. Webhook syncs to MongoDB user model
3. Middleware checks `sessionClaims.role` for admin routes

## Styling Conventions

### When to Use Client Components

Use `"use client"` directive for:
- Components with `useState`, `useEffect`, or other React hooks
- Event handlers (`onClick`, `onChange`, etc.)
- Browser APIs (window, document)
- Third-party libraries that require client-side rendering

**Examples**:
- `components/NavBar/Navbar.tsx` - Uses `useState` for dropdown/menu state
- `components/InterviewCard.tsx` - Uses `useState` for search and views
- Form components with controlled inputs

### Consistent Class Patterns

**Card Wrapper**:
```tsx
className="group relative" // Parent for group-hover effects
```

**Glassmorphism Surface**:
```tsx
className="glass rounded-2xl p-6 backdrop-blur-xl bg-background/95"
```

**Hover Effects**:
```tsx
className="transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
```

**Gradient Backgrounds**:
```tsx
className="gradient-primary" // or gradient-secondary
```

**Buttons**:
```tsx
// Primary action
className="gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"

// Secondary action
className="rounded-full px-6 border-2 hover:bg-muted transition-all duration-300"

// Menu items
className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
```

### Grid Layouts

**Landing Page Sections**:
```tsx
className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4"
```

**Category Pages**:
```tsx
className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
```

**Responsive Container**:
```tsx
className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8"
```

### Icon Sizing

**Standard Sizes**:
- Small: `w-3 h-3` or `w-4 h-4` (badges, inline icons)
- Medium: `w-5 h-5` or `w-6 h-6` (buttons, navigation)
- Large: `w-7 h-7` or `w-8 h-8` (logo, prominent icons)
- Extra Large: `w-10 h-10` to `w-20 h-20` (card icons)

**Icon Containers**:
```tsx
<div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
  <Image src={icon} alt="Icon" width={40} height={40} />
</div>
```

### Z-Index Hierarchy

Standard z-index layers:
- `-z-10` - Background effects (glow, blur)
- `z-0` - Default layer
- `z-10` - Content layer
- `z-20` - Floating elements (badges)
- `z-50` - Dropdowns, modals, navbar

## Design Documentation

Comprehensive design documentation is available in the `docs/` directory:

### UI/UX Documentation

1. **`docs/NAVBAR_REDESIGN.md`**
   - Complete navbar design breakdown
   - Sticky positioning implementation
   - Glassmorphism dropdowns
   - Logo design with glow effects
   - Mobile menu patterns
   - Color schemes and animations

2. **`docs/PROFESSIONAL_BORDERS.md`**
   - Multi-layer border architecture
   - Gradient border technique (p-[2px] method)
   - Inner shadow and overlay effects
   - Glow halo implementation
   - Animation timelines
   - Performance optimizations

3. **`docs/LANDING_PAGE_GRID_REDESIGN.md`**
   - Grid layout transformation (carousel → 2×4 grid)
   - Compact card design patterns
   - Responsive behavior
   - Badge and stats implementation

4. **`docs/CATEGORY_PAGES_REDESIGN.md`**
   - Hero section design
   - Search bar enhancements
   - Professional badge system
   - Empty state patterns
   - Filtering and results display

### Design Principles

**Consistency**:
- Use established patterns from existing components
- Match color schemes to page context (primary for languages, secondary for roles)
- Maintain spacing and typography hierarchy

**Performance**:
- Prefer CSS animations over JavaScript
- Use `transition-all` for smooth multi-property changes
- Implement proper layer management with z-index

**Accessibility**:
- Maintain WCAG AAA color contrast
- Include focus states on interactive elements
- Use semantic HTML (nav, section, article)
- Support keyboard navigation
- Test in dark and light modes

**Responsiveness**:
- Mobile-first approach
- Use Tailwind breakpoints (sm, md, lg, xl)
- Test on multiple screen sizes
- Ensure touch targets are ≥44px on mobile

### Common Patterns to Follow

**When creating new pages**:
1. Add hero section with stats and floating orbs
2. Use consistent container (`max-w-7xl mx-auto px-4`)
3. Implement search if showing multiple items
4. Use appropriate gradient theme (primary/secondary)
5. Add empty states for no results

**When creating new cards**:
1. Use multi-layer gradient border pattern
2. Include glassmorphism backdrop blur
3. Add lift animation on hover (`-translate-y-2`)
4. Include gradient overlay at 5% opacity
5. Implement glow effect with `blur-2xl`

**When adding navigation**:
1. Use rounded button style for menu items
2. Add hover states (color + background tint)
3. Include smooth transitions (200-300ms)
4. Match navbar color scheme (emerald/teal)

### File Organization

**Component Files**:
- Place reusable components in `components/`
- Page-specific components can stay in the page directory
- Use clear, descriptive names (e.g., `InterviewCard`, `ProfessionsCard`)

**Documentation**:
- Document major UI changes in `docs/`
- Include code examples and visual descriptions
- Explain technical implementation details
- List accessibility and performance considerations
