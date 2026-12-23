import DataTableTicketApproval from "@/components/dashboard/admin/ticket-approval/data-table-ticket-approval";
import { Main, MainTitle } from "@/components/dashboard/main";

export default function TicketApprovalPage() {
  return (
    <Main>
      <MainTitle title="Persetujuan" description="Kelola persetujuan tiket EO sebelum rilis" />
      <DataTableTicketApproval />
    </Main>
  )
}
