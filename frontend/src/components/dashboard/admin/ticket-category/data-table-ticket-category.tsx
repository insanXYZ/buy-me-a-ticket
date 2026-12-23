"use client"

import { CreateColumnHelper, DataTable } from "@/components/data-table"
import { ItemQueryTicketCategoriesResponse, QueryTicketCategoriesResponse } from "@/dto/ticket-dto"
import { GRAPH_QUERY_TICKET_CATEGORY } from "@/graph/ticket-graph"
import { useQuery } from "@apollo/client/react"
import DropdownAction from "./data-table-dropdown-action"

const columnHelper = CreateColumnHelper<ItemQueryTicketCategoriesResponse>()
const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Nama",
  }),
  columnHelper.accessor("number_of_tickets", {
    header: "Jumlah Tiket",
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      const original = row.original
      return (
        <div className="flex justify-end">
          <div className="h-8 w-8 p-0 flex items-center justify-center">
            <DropdownAction ticket={original} />
          </div>
        </div>
      )
    },
  }),
])

export const DataTableTicketCategory = () => {
  const { loading, data } = useQuery(GRAPH_QUERY_TICKET_CATEGORY)
  return (
    <DataTable loading={loading} searchKey="name" searchPlaceholder="cari kategori..." columns={columns} data={data ? (data as QueryTicketCategoriesResponse).ticketCategories.data : []} />
  )
}

