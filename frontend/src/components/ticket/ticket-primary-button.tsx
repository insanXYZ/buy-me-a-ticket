import { Download, Plus } from "lucide-react";
import { Button } from "../ui/button";

export default function TicketPrimaryButton() {
  return (
    <div className="flex gap-2">
      <Button variant="outline" className="space-x-1">
        Download
        <Download></Download>
      </Button>

      <Button className="space-x-1">
        Create
        <Plus color="white"></Plus>
      </Button>
    </div>
  )
}
