"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ToastSuccess } from "@/components/toast"
import { DeleteTicketCategoryResponse, TicketCategory } from "@/dto/ticket-dto"
import { GRAPH_MUTATION_DELETE_TICKET_CATEGORY, GRAPH_QUERY_TICKET_CATEGORY } from "@/graph/ticket-graph"
import { useMutation } from "@/hooks/apollo"

interface DialogDeleteTicketCategoryProps {
  ticket: TicketCategory
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function DialogDeleteTicketCategory({ ticket, open, onOpenChange }: DialogDeleteTicketCategoryProps) {
  const [deleteTicketCategory] = useMutation({
    query: GRAPH_MUTATION_DELETE_TICKET_CATEGORY,
    refetchQueries: [
      { query: GRAPH_QUERY_TICKET_CATEGORY }
    ],
    onCompleted: (data: DeleteTicketCategoryResponse) => {
      ToastSuccess(data.deleteTicketCategory.message)
      onOpenChange(false)
    }
  })


  const onDelete = () => {
    deleteTicketCategory({
      variables: {
        ticket_category_id: ticket.id
      }
    })
  }


  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Apakah kamu yakin ingin menghapus kategori {ticket.name}?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction onClick={(e) => {
            e.preventDefault()
            onDelete()
          }}>Hapus</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
