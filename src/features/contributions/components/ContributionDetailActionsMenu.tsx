import { Lock, LockOpen, MoreVertical, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { ContributionDto } from "../types/contribution"

interface ContributionDetailActionsMenuProps {
  contribution: ContributionDto
  canUpdate: boolean
  canRecordExpense: boolean
  onRecordExpense: () => void
  onClose: () => void
  onReopen: () => void
}

export default function ContributionDetailActionsMenu({
  contribution,
  canUpdate,
  canRecordExpense,
  onRecordExpense,
  onClose,
  onReopen,
}: ContributionDetailActionsMenuProps) {
  const isOpen = contribution.status === "OPEN"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${contribution.title}`}>
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {canRecordExpense ? (
          <DropdownMenuItem onClick={onRecordExpense}>
            <Receipt className="size-4" />
            Record expense
          </DropdownMenuItem>
        ) : null}
        {canUpdate ? (
          <DropdownMenuItem onClick={isOpen ? onClose : onReopen}>
            {isOpen ? <Lock className="size-4" /> : <LockOpen className="size-4" />}
            {isOpen ? "Close" : "Reopen"}
          </DropdownMenuItem>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
