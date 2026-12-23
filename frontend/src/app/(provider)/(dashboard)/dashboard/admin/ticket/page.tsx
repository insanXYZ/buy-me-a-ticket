"use client"

import { Main, MainTitle } from "@/components/dashboard/main";
import TicketPrimaryButton from "@/components/dashboard/ticket/ticket-primary-button";


export default function TicketPage() {

  return (
    <Main>
      <MainTitle title="Tiket" description="Atur informasi tiket acaramu disini!">
        <TicketPrimaryButton />
      </MainTitle>

    </Main>
  )
}
