import { TicketCategory } from "@/dto/ticket-dto";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { EllipsisVertical, SquarePen, Trash } from "lucide-react";
import { useState } from "react";
import DialogEditTicketCategory from "./dialog-edit-ticket-category";

export default function DropdownAction({ ticket }: { ticket: TicketCategory }) {
  const [openEdit, setOpenEdit] = useState(false)


  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost">
          <EllipsisVertical />
        </Button>} />
        <DropdownMenuContent className="w-40" align="end">
          <DropdownMenuItem onClick={() => setOpenEdit(true)}>
            <SquarePen />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Trash />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu >

      <DialogEditTicketCategory onOpenChange={setOpenEdit} open={openEdit} ticket={ticket} />

    </>

  )

}
