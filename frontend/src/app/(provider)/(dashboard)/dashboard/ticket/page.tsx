"use client"

import { Main, MainTitle } from "@/components/dashboard/main";
import TicketPrimaryButton from "@/components/dashboard/ticket/ticket-primary-button";
import { DataTable, DataTableFeatures } from "@/components/data-table";
import { GRAPH_QUERY_TICKETS_EO } from "@/dto/ticket-dto";
import { useQuery } from "@apollo/client/react";
import { createColumnHelper } from "@tanstack/react-table";


export default function TicketPage() {
  const { loading, error, data } = useQuery(GRAPH_QUERY_TICKETS_EO)

  return (
    <Main>
      <MainTitle title="Tiket" description="Atur informasi tiket acaramu disini!">
        <TicketPrimaryButton />
      </MainTitle>
      {/* <DataTable searchKey="email" searchPlaceholder="cari email..." columns={columns} data={payments} /> */}

    </Main>
  )
}
