import { TicketApproval } from "@/dto/ticket-dto";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ClipboardCheck, EllipsisVertical, Eye } from "lucide-react";
import { useState } from "react";
import DialogReviewTicketApproval from "./dialog-review-ticket-approval";

export default function DropdownAction({ ticketApproval }: { ticketApproval: TicketApproval }) {
  const [openReview, setOpenReview] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)


  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost">
          <EllipsisVertical />
        </Button>} />
        <DropdownMenuContent className="w-40" align="end">
          <DropdownMenuItem onClick={() => setOpenReview(!openReview)}>
            <ClipboardCheck />
            Tinjau
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Eye />
            Detail Tiket
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu >


      <DialogReviewTicketApproval ticketApproval={ticketApproval} open={openReview} onOpenChange={setOpenReview} />


    </>

  )

}
