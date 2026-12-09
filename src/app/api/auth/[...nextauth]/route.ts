import { authOptionsForLogin } from "@/lib/nextAuthOptionsForLogIn"
import NextAuth from "next-auth"

const handler = NextAuth(authOptionsForLogin)

export { handler as GET, handler as POST }