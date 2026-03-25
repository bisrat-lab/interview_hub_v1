import { auth } from "@clerk/nextjs/server";

export async function getCurrentUserRole () {
    const { userId, sessionClaims, redirectToSignIn} = await auth();
    return {
        userId: userId,  // Clerk user ID (e.g., user_3BD...)
        userMongoId: sessionClaims?.userMongoId,  // MongoDB ObjectId
        role: sessionClaims?.role,
        redirectToSignIn
    }
}