import { useState } from "react"
import { Loader2, Plus } from "lucide-react"
import AppHeader from "@/components/shared/AppHeader"
import ConfirmDialog from "@/components/shared/ConfirmDialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { useRemountKey } from "@/hooks/useRemountKey"
import { useDocumentTitle } from "@/hooks/useDocumentTitle"
import UserFormDialog from "@/features/users/components/UserFormDialog"
import type { UserFormSubmitInput } from "@/features/users/components/UserFormDialog"
import { useUserActions } from "@/features/users/hooks/useUsers"
import MemberFormDialog from "./components/MemberFormDialog"
import MemberList from "./components/MemberList"
import { useMembers } from "./hooks/useMembers"
import type { CreateMemberInput, MemberDto } from "./types/member"

export default function MembersPage() {
  const { user } = useAuth()
  useDocumentTitle("Members")
  const { members, status, error, search, setSearch, refresh, create, update, deactivate } =
    useMembers()
  const { create: createUser } = useUserActions()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<MemberDto | null>(null)
  const [confirmTarget, setConfirmTarget] = useState<MemberDto | null>(null)
  const { key: formKey, remount: remountForm } = useRemountKey()

  const [userFormOpen, setUserFormOpen] = useState(false)
  const [presetMember, setPresetMember] = useState<{
    id: string
    name: string
    phone: string | null
  } | null>(null)
  const { key: userFormKey, remount: remountUserForm } = useRemountKey()

  const canWrite = user ? user.isAdmin || user.permissions.includes("members:write") : false
  const canManageUsers = user ? user.isAdmin || user.permissions.includes("users:write") : false

  const openCreate = () => {
    setEditing(null)
    remountForm()
    setFormOpen(true)
  }

  const openEdit = (member: MemberDto) => {
    setEditing(member)
    remountForm()
    setFormOpen(true)
  }

  const handleSubmit = async (input: CreateMemberInput) => {
    return editing ? update(editing.id, input) : create(input)
  }

  const handleToggleActive = (member: MemberDto) => {
    if (member.isActive) {
      setConfirmTarget(member)
    } else {
      void update(member.id, { isActive: true })
    }
  }

  const handleConfirmDeactivate = async () => {
    if (!confirmTarget) {
      return false
    }
    return deactivate(confirmTarget.id)
  }

  const openCreateUser = (member: MemberDto) => {
    setPresetMember({ id: member.id, name: member.name, phone: member.phone })
    remountUserForm()
    setUserFormOpen(true)
  }

  const handleCreateUser = async (input: UserFormSubmitInput) => {
    if (!input.password) {
      return false
    }
    const ok = await createUser({
      name: input.name,
      phone: input.phone,
      memberId: input.memberId,
      password: input.password,
    })
    if (ok) {
      refresh()
    }
    return ok
  }

  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 py-4">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h1 className="text-xl font-semibold">Members</h1>
          {canWrite ? (
            <Button onClick={openCreate}>
              <Plus className="size-4" />
              Add member
            </Button>
          ) : null}
        </div>
        <Input
          type="search"
          placeholder="Search members..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="mb-4"
        />
        {status === "loading" && members.length === 0 ? (
          <div className="flex justify-center py-12">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : (
          <MemberList
            members={members}
            canWrite={canWrite}
            onEdit={openEdit}
            onToggleActive={handleToggleActive}
            onCreateUser={canManageUsers ? openCreateUser : undefined}
          />
        )}
      </main>
      <MemberFormDialog
        key={formKey}
        open={formOpen}
        onOpenChange={setFormOpen}
        member={editing}
        onSubmit={handleSubmit}
      />
      <UserFormDialog
        key={userFormKey}
        open={userFormOpen}
        onOpenChange={setUserFormOpen}
        user={null}
        presetMember={presetMember}
        onSubmit={handleCreateUser}
      />
      <ConfirmDialog
        open={confirmTarget !== null}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmTarget(null)
          }
        }}
        title="Deactivate member?"
        description={`This will deactivate ${confirmTarget?.name ?? "this member"}. They will no longer be shown as active.`}
        confirmLabel="Deactivate"
        onConfirm={handleConfirmDeactivate}
      />
    </div>
  )
}
