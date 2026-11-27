import { useState } from "react"
import type { FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { UpdateProfileInput } from "../types/profile"

const PHONE_REGEX = /^07\d{8}$/

interface ProfileDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: { name: string; phone: string } | null
  onSubmit: (input: UpdateProfileInput) => Promise<boolean>
}

export default function ProfileDetailsDialog({
  open,
  onOpenChange,
  user,
  onSubmit,
}: ProfileDetailsDialogProps) {
  const [name, setName] = useState(user?.name ?? "")
  const [phone, setPhone] = useState(user?.phone ?? "")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const phoneError = phone.trim() !== "" && !PHONE_REGEX.test(phone.trim())
  const submitDisabled =
    isSubmitting || name.trim() === "" || phone.trim() === "" || phoneError

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitDisabled) {
      return
    }
    setIsSubmitting(true)
    const ok = await onSubmit({ name: name.trim(), phone: phone.trim() })
    setIsSubmitting(false)
    if (ok) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Update your name and phone number.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-name">Name</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Full name"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-phone">Phone</Label>
            <Input
              id="profile-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="07XXXXXXXX"
              pattern="^07\d{8}$"
              title="Phone must be 10 digits starting with 07"
              aria-invalid={phoneError || undefined}
              required
            />
            {phoneError ? (
              <p className="text-xs text-destructive">Phone must be 10 digits starting with 07</p>
            ) : null}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitDisabled}>
              {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
