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
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Authentication**: Clerk (role-based: admin/user)
- **Form Validation**: React Hook Form + Zod
- **UI Components**: Radix UI primitives
- **Code Editor**: Monaco Editor
- **Code Execution**: Piston API (emkc.org)
- **File Storage**: Firebase Storage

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
