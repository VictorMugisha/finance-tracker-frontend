import { Lock, LockOpen, MoreVertical, Pencil, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { RecurringContributionDto } from "../types/recurring"

interface RecurringDetailActionsMenuProps {
  recurring: RecurringContributionDto
  canCreate: boolean
  canWrite: boolean
  onRollover: () => void
  onEdit: () => void
  onClose: () => void
  onReopen: () => void
}

export default function RecurringDetailActionsMenu({
  recurring,
  canCreate,
  canWrite,
  onRollover,
  onEdit,
  onClose,
  onReopen,
}: RecurringDetailActionsMenuProps) {
  const isClosed = recurring.isClosed

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${recurring.title}`}>
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {canCreate && !isClosed ? (
          <DropdownMenuItem onClick={onRollover}>
            <RefreshCw className="size-4" />
            Roll over
          </DropdownMenuItem>
        ) : null}
        {canWrite && !isClosed ? (
          <DropdownMenuItem onClick={onEdit}>
            <Pencil className="size-4" />
            Edit
          </DropdownMenuItem>
        ) : null}
        {canWrite && !isClosed ? (
          <DropdownMenuItem onClick={onClose}>
            <Lock className="size-4" />
            Close
          </DropdownMenuItem>
        ) : null}
        {canWrite && isClosed ? (
          <DropdownMenuItem onClick={onReopen}>
            <LockOpen className="size-4" />
            Reopen
          </DropdownMenuItem>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
