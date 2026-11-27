import { api } from "@/api/api"
import type { Envelope } from "@/api/types"
import type { ChangePasswordInput, ProfileDto, UpdateProfileInput } from "../types/profile"

async function updateProfile(input: UpdateProfileInput): Promise<Envelope<ProfileDto>> {
  const res = await api.patch<Envelope<ProfileDto>>("/profile", input)
  return res.data
}

async function changePassword(
  input: ChangePasswordInput
): Promise<Envelope<{ updated: boolean }>> {
  const res = await api.patch<Envelope<{ updated: boolean }>>("/profile/password", input)
  return res.data
}

export const profileApi = {
  updateProfile,
  changePassword,
}
