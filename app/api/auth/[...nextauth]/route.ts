import { userUseCases } from "@/src/core/usecases/composition";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const auth = NextAuth({
  providers: [
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        try {
          const user = await userUseCases.verifyCredentials.execute(credentials.email, credentials.password);
          return user;
        } catch (error) {
          return null
        }
      },
    })
  ],
  session: { strategy: "jwt" }
});

export { auth as GET, auth as POST };
