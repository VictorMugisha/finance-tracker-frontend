import type { AuthUser } from "@/types/auth-user"

export interface LoginResponse {
  token: string
  user: AuthUser
}

export type AuthStatus = "idle" | "loading" | "authenticated" | "unauthenticated"
