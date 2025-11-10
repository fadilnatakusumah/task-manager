import { eq } from "drizzle-orm";
import { getServerSession } from "next-auth";

import { auth } from "@/app/api/auth/[...nextauth]/route";
import { db } from "@/src/adapters/db/drizzle/client";
import { users } from "@/src/adapters/db/drizzle/schema";
import { redirect } from "next/navigation";

export async function getCurrentUserSession() {
  const session = await getServerSession(auth) as { user: { email: string } };
  if (session?.user?.email) {
    const user = db.query.users.findFirst({
      where: eq(users.email, session.user.email),
    })
    return user;
  }
  return null
}