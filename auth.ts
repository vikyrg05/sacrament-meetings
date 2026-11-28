import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { sql } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
    pages: {
        signIn: "/login",
    },
    session: {
        strategy: "jwt",
    },
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (
                    typeof credentials?.email !== "string" ||
                    typeof credentials?.password !== "string"
                ) {
                    return null;
                }

                const email = credentials.email.trim().toLowerCase();
                const password = credentials.password;

                const users = await sql`
                    SELECT id, email, password_hash
                    FROM users
                    WHERE email = ${email}
                    LIMIT 1
                `;

                const user = users[0] as
                    | {
                          id: string;
                          email: string;
                          password_hash: string;
                      }
                    | undefined;

                if (!user) {
                    return null;
                }

                const passwordMatches = await compare(
                    password,
                    user.password_hash
                );

                if (!passwordMatches) {
                    return null;
                }

                return {
                    id: String(user.id),
                    email: user.email,
                };
            },
        }),
    ],
});
