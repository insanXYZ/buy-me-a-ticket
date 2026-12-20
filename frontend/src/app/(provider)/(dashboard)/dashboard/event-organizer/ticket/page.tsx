"use client"

import { Main, MainTitle } from "@/components/dashboard/main";
import TicketPrimaryButton from "@/components/dashboard/ticket/ticket-primary-button";


export default function TicketPage() {

  return (
    <Main>
      <MainTitle title="Kategori Tiket" description="Lihat atau Atur Kategori Tiket">
        <TicketPrimaryButton />
      </MainTitle>
      {/* <DataTable searchKey="email" searchPlaceholder="cari email..." columns={columns} data={payments} /> */}

    </Main>
  )
}
