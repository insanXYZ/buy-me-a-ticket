"use client"

import { Main, MainTitle } from "@/components/dashboard/main";
import TicketPrimaryButton from "@/components/dashboard/ticket/ticket-primary-button";


export default function TicketPage() {

  // const { loading, error, refetch, data } = useQuery(GRAPH_QUERY_TICKET_CATEGORY)

  return (
    <Main>
      <MainTitle title="Kategori Tiket" description="Lihat atau Atur Kategori Tiket">
        <TicketPrimaryButton />
      </MainTitle>
      {/* <DataTable searchKey="email" searchPlaceholder="cari email..." columns={columns} data={payments} /> */}

    </Main>
  )
}
