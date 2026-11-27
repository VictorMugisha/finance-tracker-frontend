import type { UserDto } from "@/features/users/types/user"

export type ProfileDto = UserDto

export interface UpdateProfileInput {
  name?: string
  phone?: string
}

export interface ChangePasswordInput {
  currentPassword: string
  newPassword: string
}
