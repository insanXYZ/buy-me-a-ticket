"use client"

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

export default function ButtonCreateTicket() {
  return (
    <Dialog>
      <DialogTrigger render={
        <Button className="space-x-1">
          Create
          <Plus color="white" />
        </Button>
      } />
      <DialogContent className={"max-w-7xl!"}>
        <DialogHeader>
          <DialogTitle>Buat Tiket</DialogTitle>
        </DialogHeader>


        <DialogFooter>
          <DialogClose render={<Button variant="outline">Close</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
