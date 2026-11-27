import { useCallback, useState } from "react"
import toast from "react-hot-toast"
import { formatErrorToast, formatToastMessage } from "@/api/errors"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { profileApi } from "../api/profileApi"
import type { ChangePasswordInput, UpdateProfileInput } from "../types/profile"

export function useProfileActions() {
  const { refreshUser } = useAuth()
  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const updateProfile = useCallback(
    async (input: UpdateProfileInput): Promise<boolean> => {
      setIsSavingProfile(true)
      try {
        const envelope = await profileApi.updateProfile(input)
        await refreshUser().catch(() => undefined)
        toast.success(formatToastMessage(envelope.statusCode, envelope.message))
        return true
      } catch (err) {
        toast.error(formatErrorToast(err))
        return false
      } finally {
        setIsSavingProfile(false)
      }
    },
    [refreshUser]
  )

  const changePassword = useCallback(
    async (input: ChangePasswordInput): Promise<boolean> => {
      setIsChangingPassword(true)
      try {
        const envelope = await profileApi.changePassword(input)
        toast.success(formatToastMessage(envelope.statusCode, envelope.message))
        return true
      } catch (err) {
        toast.error(formatErrorToast(err))
        return false
      } finally {
        setIsChangingPassword(false)
      }
    },
    []
  )

  return { updateProfile, changePassword, isSavingProfile, isChangingPassword }
}
