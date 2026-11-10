import "server-only";

import mongoose from "mongoose";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";

/**
 * Server-side authorization helpers.
 *
 * Every exported server action is a public POST endpoint that can be invoked
 * directly (by action ID) regardless of which page imported it, so middleware
 * alone never protects a mutation. Call one of these guards at the top of every
 * privileged server action, layout or route handler.
 *
 * Identity always comes from the verified Clerk session (`auth()`), never from
 * values supplied by the client.
 */

export interface AuthorizedUser {
  /** Clerk user ID */
  userId: string;
  /** MongoDB user ObjectId (from session claims), when present */
  userMongoId: string | null;
  role: string | null;
}

export const UNAUTHENTICATED_RESULT = {
  success: false as const,
  message: "You must be signed in to perform this action.",
};

export const FORBIDDEN_RESULT = {
  success: false as const,
  message: "You do not have permission to perform this action.",
};

function asNonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

/** Returns the signed-in user, or null for anonymous visitors. */
export async function getAuthorizedUser(): Promise<AuthorizedUser | null> {
  const { userId, userMongoId, role } = await getCurrentUserRole();
  const clerkId = asNonEmptyString(userId);
  if (!clerkId) return null;

  return {
    userId: clerkId,
    userMongoId: asNonEmptyString(userMongoId),
    role: asNonEmptyString(role),
  };
}

export function isAdminRole(role: unknown): boolean {
  return role === "admin";
}

/** Returns the signed-in administrator, or null if the caller is not an admin. */
export async function getAuthorizedAdmin(): Promise<AuthorizedUser | null> {
  const user = await getAuthorizedUser();
  if (!user || !isAdminRole(user.role)) return null;
  return user;
}

export function isValidObjectId(value: unknown): value is string {
  return typeof value === "string" && mongoose.Types.ObjectId.isValid(value) && /^[a-f\d]{24}$/i.test(value);
}

/** Escape user input before embedding it in a RegExp (prevents regex injection / ReDoS). */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
