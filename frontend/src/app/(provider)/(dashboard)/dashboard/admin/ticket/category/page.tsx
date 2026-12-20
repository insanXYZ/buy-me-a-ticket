"use client"

import ButtonCreateTicketCategory from "@/components/dashboard/admin/ticket-category/button-create-ticket-category";
import { Main, MainTitle } from "@/components/dashboard/main";
import { CreateColumnHelper, DataTable, DataTableFeatures } from "@/components/data-table";
import { QueryTicketCategoriesResponse, TicketCategory } from "@/dto/ticket-dto";
import { GRAPH_QUERY_TICKET_CATEGORY } from "@/graph/ticket-graph";
import { useQuery } from "@apollo/client/react";

const columnHelper = CreateColumnHelper<TicketCategory>()
const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Nama",
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      return (
        <div className="flex justify-end">
          <div className="h-8 w-8 p-0 flex items-center justify-center">

          </div>
        </div>
      )
    },
  }),
])


export default function CategoryPage() {
  const { loading, error, refetch, data } = useQuery(GRAPH_QUERY_TICKET_CATEGORY)

  return (
    <Main>
      <MainTitle title="Tiket Kategori" description="Atur kategori tiket">
        <ButtonCreateTicketCategory />
      </MainTitle>
      <DataTable searchKey="name" searchPlaceholder="cari kategori..." columns={columns} data={data ? (data as QueryTicketCategoriesResponse).ticketCategories.data : []} />

    </Main>
  )
}
