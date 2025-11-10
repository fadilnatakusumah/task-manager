import { userUseCases } from "@/src/core/usecases/composition";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const auth = NextAuth({
  providers: [
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        try {
          const user = await userUseCases.verifyCredentials.execute(
            credentials.email,
            credentials.password
          );

          if (user) {
            // Return a plain, serializable object.
            // Omit passwordHash and any other non-serializable fields like Date objects.
            return {
              id: user.id,
              email: user.email,
              name: user.name,
            };
          }
          return null;
        } catch (error) {
          console.error("Authorize error:", error);
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    // To include id and name in the session token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        // @ts-ignore
        session.user.id = token.id as string;
        session.user.name = token.name as string;
      }
      return session;
    },
  },
});

export { auth as GET, auth as POST };
