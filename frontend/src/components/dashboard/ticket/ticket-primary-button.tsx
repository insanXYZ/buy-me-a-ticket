import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import ButtonCreateTicket from "./button-create-ticket";

export default function TicketPrimaryButton() {
  return (
    <div className="flex gap-2">
      <Button variant="outline" className="space-x-1">
        Download
        <Download></Download>
      </Button>

      <ButtonCreateTicket />
    </div>
  )
}
