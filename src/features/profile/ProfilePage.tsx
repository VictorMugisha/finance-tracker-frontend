import { useState } from "react"
import { KeyRound, Pencil } from "lucide-react"
import AppHeader from "@/components/shared/AppHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { useRemountKey } from "@/hooks/useRemountKey"
import { useDocumentTitle } from "@/hooks/useDocumentTitle"
import ChangePasswordDialog from "./components/ChangePasswordDialog"
import ProfileDetailsDialog from "./components/ProfileDetailsDialog"
import { useProfileActions } from "./hooks/useProfile"

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="truncate text-sm font-medium">{value}</span>
    </div>
  )
}

export default function ProfilePage() {
  const { user } = useAuth()
  useDocumentTitle("Profile")
  const { updateProfile, changePassword } = useProfileActions()

  const [editOpen, setEditOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const { key: editKey, remount: remountEdit } = useRemountKey()
  const { key: passwordKey, remount: remountPassword } = useRemountKey()

  const openEdit = () => {
    remountEdit()
    setEditOpen(true)
  }

  const openChangePassword = () => {
    remountPassword()
    setPasswordOpen(true)
  }

  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 py-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-semibold">Profile</h1>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={openEdit}>
              <Pencil className="size-4" />
              Edit profile
            </Button>
            <Button variant="outline" onClick={openChangePassword}>
              <KeyRound className="size-4" />
              Change password
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account</CardTitle>
            <CardDescription>Your account details</CardDescription>
          </CardHeader>
          <CardContent className="divide-y">
            <InfoRow label="Name" value={user?.name ?? "—"} />
            <InfoRow label="Phone" value={user?.phone ?? "—"} />
            <InfoRow label="Role" value={user?.role ?? "External"} />
            <InfoRow label="Access" value={user?.isAdmin ? "Admin" : "Standard"} />
            <InfoRow
              label="Permissions"
              value={user?.isAdmin ? "All" : String(user?.permissions.length ?? 0)}
            />
          </CardContent>
        </Card>
      </main>

      <ProfileDetailsDialog
        key={`profile-${editKey}`}
        open={editOpen}
        onOpenChange={setEditOpen}
        user={user ? { name: user.name, phone: user.phone } : null}
        onSubmit={updateProfile}
      />
      <ChangePasswordDialog
        key={`password-${passwordKey}`}
        open={passwordOpen}
        onOpenChange={setPasswordOpen}
        onSubmit={changePassword}
      />
    </div>
  )
}
