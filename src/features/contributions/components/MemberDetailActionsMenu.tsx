import { MoreVertical, Pencil, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface MemberDetailActionsMenuProps {
  memberName: string
  canEditAssignment: boolean
  canRecordPayment: boolean
  onEditAssignment: () => void
  onAddPayment: () => void
}

export default function MemberDetailActionsMenu({
  memberName,
  canEditAssignment,
  canRecordPayment,
  onEditAssignment,
  onAddPayment,
}: MemberDetailActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${memberName}`}>
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {canEditAssignment ? (
          <DropdownMenuItem onClick={onEditAssignment}>
            <Pencil className="size-4" />
            Edit Assignment
          </DropdownMenuItem>
        ) : null}
        {canRecordPayment ? (
          <DropdownMenuItem onClick={onAddPayment}>
            <Plus className="size-4" />
            Add Payment
          </DropdownMenuItem>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
