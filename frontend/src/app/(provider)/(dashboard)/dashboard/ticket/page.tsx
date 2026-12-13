"use client"

import { Main, MainTitle } from "@/components/dashboard/main";
import { DataTable, DataTableFeatures } from "@/components/data-table";
import TicketPrimaryButton from "@/components/ticket/ticket-primary-button";
import { GRAPH_QUERY_TICKETS_EO } from "@/dto/ticket-dto";
import { useQuery } from "@apollo/client/react";
import { createColumnHelper } from "@tanstack/react-table";


type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

const payments: Payment[] = [
  {
    id: "728ed52f",
    amount: 100,
    status: "pending",
    email: "m@example.com",
  },
  {
    id: "489e1d42",
    amount: 125,
    status: "processing",
    email: "example@gmail.com",
  },
]

const columnHelper = createColumnHelper<DataTableFeatures, Payment>()

const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
  }),
  columnHelper.accessor("email", {
    header: "Email",
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
  }),
])

export default function TicketPage() {
  const _ = useQuery(GRAPH_QUERY_TICKETS_EO)

  return (
    <Main>
      <MainTitle title="Tiket" description="Atur informasi tiket acaramu disini!">
        <TicketPrimaryButton />
      </MainTitle>
      <DataTable columns={columns} data={payments} />

    </Main>
  )
}
