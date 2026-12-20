"use client"

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import ButtonCreate from "../button-create-item";

export default function ButtonCreateTicket() {
  return (
    <Dialog>
      <DialogTrigger render={
        <ButtonCreate />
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
