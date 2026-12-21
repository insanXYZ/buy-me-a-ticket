import ButtonCreateTicketCategory from "@/components/dashboard/admin/ticket-category/button-create-ticket-category";
import { DataTableTicketCategory } from "@/components/dashboard/admin/ticket-category/data-table-ticket-category";
import { Main, MainTitle } from "@/components/dashboard/main";

export default function TicketCategoryPage() {
  return (
    <Main>
      <MainTitle title="Tiket Kategori" description="Atur kategori tiket">
        <ButtonCreateTicketCategory />
      </MainTitle>
      <DataTableTicketCategory />
    </Main>
  )
}
