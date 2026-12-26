"use client"

import { CreateColumnHelper, DataTable } from "@/components/data-table"
import { QueryTicketApprovalsResponse, TicketApproval } from "@/dto/ticket-dto"
import { GRAPH_QUERY_TICKET_APPROVALS_ADMIN } from "@/graph/ticket-graph"
import { useQuery } from "@apollo/client/react"
import DropdownAction from "./data-table-dropdown-action"
import { DateTime } from "luxon"

const columnHelper = CreateColumnHelper<TicketApproval>()
const columns = columnHelper.columns([
  columnHelper.accessor("ticket.organizer.name", {
    header: "Event Organizer"
  }),
  columnHelper.accessor("ticket.ticket_detail.title", {
    id: "ticket_title",
    header: "Nama Tiket"
  }),
  columnHelper.accessor("ticket.ticket_category.name", {
    header: "Kategori"
  }),
  columnHelper.accessor("created_at", {
    header: "Tanggal Pengajuan"
  }),
  columnHelper.display({
    id: "action",
    cell: ({ row }) => {
      const original = row.original
      return (
        <div className="flex justify-end">
          <div className="h-8 w-8 p-0 flex items-center justify-center">
            <DropdownAction ticketApproval={original} />
          </div>
        </div>
      )
    }
  })
])

const sampleData: TicketApproval[] = [
  {
    id: 1,
    created_at: DateTime.now().toFormat("yyyy LLL dd"),
    status: "pending",
    ticket_id: 2,
    ticket: {
      id: 2,
      organizer: {
        name: "Isan sadikin",
        id: 1,
        email: "nndsd",
        role: "EventOrganizer"
      },
      ticket_detail: {
        id: 3,
        description: "nkdsakdad",
        title: "tiket anu",
        event_date: "",
        event_end_time: "",
        event_start_time: "",
        image: "",
        location: "",
        slug: "",
        term_and_condition: ""
      },
      ticket_category: {
        id: 2,
        name: "Karnaval"
      },
      ticket_variants: []
    }
  }

]

export default function DataTableTicketApproval() {
  // const { loading, data } = useQuery(GRAPH_QUERY_TICKET_APPROVALS_ADMIN)

  return (
    <DataTable columns={columns} loading={false} searchKey="ticket_title" searchPlaceholder="Cari tiket..." data={sampleData} />
  )
}
