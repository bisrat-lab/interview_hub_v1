import { auth } from "@clerk/nextjs/server";

export async function getCurrentUserRole () {
    const { userId, sessionClaims, redirectToSignIn} = await auth();
    return {
        userMongoId : userId,
        userId : sessionClaims?.userMongoId,
        role: sessionClaims?.role,
        redirectToSignIn
    }
}