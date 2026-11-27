import { useState } from "react"
import toast from "react-hot-toast"
import { formatErrorToast, formatToastMessage } from "@/api/errors"
import { useAuth } from "./useAuth"

export function useLoginFlow() {
  const { login } = useAuth()
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const canSubmit = phone.trim() !== "" && password !== ""

  const submit = async () => {
    if (!canSubmit) {
      return
    }
    setIsSubmitting(true)
    try {
      const envelope = await login({ phone, password })
      toast.success(formatToastMessage(envelope.statusCode, envelope.message))
    } catch (err) {
      toast.error(formatErrorToast(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    phone,
    setPhone,
    password,
    setPassword,
    isSubmitting,
    canSubmit,
    submit,
  }
}
