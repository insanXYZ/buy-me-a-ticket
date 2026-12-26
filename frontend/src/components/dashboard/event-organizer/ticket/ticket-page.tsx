import ButtonCreate from "../../button-create-item";
import { MainTitle } from "../../main";

interface MainTicketPageProps {
  onClickCreate: () => void
}

export default function MainTicketPage({ onClickCreate }: MainTicketPageProps) {
  return (
    <MainTitle title="Tiket" description="Kelola seluruh tiket yang telah dibuat">
      <ButtonCreate onClick={onClickCreate} />
    </MainTitle>
  )
}
