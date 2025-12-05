import { handlers } from "@/auth" // Referring to the auth.ts we just created

console.log("Runtime:", process.env.NEXT_RUNTIME); // 'edge' or 'nodejs'
export const { GET, POST } = handlers
