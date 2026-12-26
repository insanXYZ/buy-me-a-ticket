"use client"

import CreateTicketPage from "@/components/dashboard/event-organizer/ticket/create-ticket-page";
import MainTicketPage from "@/components/dashboard/event-organizer/ticket/ticket-page";
import { Main } from "@/components/dashboard/main";
import { useState } from "react";

export default function TicketPage() {
  const [add, setAdd] = useState<boolean>(false)

  return (
    <Main>
      {add ? (
        <CreateTicketPage onClickCancel={() => setAdd(false)} />
      ) : (
        <MainTicketPage onClickCreate={() => setAdd(true)} />
      )}
    </Main>
  )
}
