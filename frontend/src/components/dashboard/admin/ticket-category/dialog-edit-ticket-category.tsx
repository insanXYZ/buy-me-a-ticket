"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UpdateTicketCategoryInfer, UpdateTicketCategorySchema } from "@/zod/schema/ticket-schema"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { ToastError, ToastSuccess } from "@/components/toast"
import { TicketCategory, UpdateTicketCategoryResponse } from "@/dto/ticket-dto"
import { GRAPH_MUTATION_UPDATE_TICKET_CATEGORY, GRAPH_QUERY_TICKET_CATEGORY } from "@/graph/ticket-graph"
import { useMutation } from "@/hooks/apollo"

interface DialogEditTicketCategoryProps {
  ticket: TicketCategory
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function DialogEditTicketCategory({ ticket, open, onOpenChange }: DialogEditTicketCategoryProps) {
  const [updateTicketCategory, { loading, data, error }] = useMutation({
    query: GRAPH_MUTATION_UPDATE_TICKET_CATEGORY,
    refetchQueries: [
      { query: GRAPH_QUERY_TICKET_CATEGORY }
    ]
  })

  const form = useForm<UpdateTicketCategoryInfer>({
    resolver: zodResolver(UpdateTicketCategorySchema),
    defaultValues: {
      name: ticket.name
    }
  })

  const onSubmit = (data: UpdateTicketCategoryInfer) => {
    updateTicketCategory({
      variables: {
        input: data,
        ticket_category_id: ticket.id
      }
    })
  }

  useEffect(() => {
    if (!loading && data) {
      const res = data as UpdateTicketCategoryResponse
      if (!error) {
        ToastSuccess(res.updateTicketCategory.message)
        form.reset()
        onOpenChange(false)
      } else {
        ToastError(res.updateTicketCategory.message)
      }
    }
  }, [loading, error])


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <DialogHeader>
            <DialogTitle>Edit Kategori</DialogTitle>
            <DialogDescription>
              Edit kategori. Tekan perbarui jika sudah sesuai.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <Label>Nama</Label>
                  <Input {...field} />
                  {fieldState.invalid && (
                    <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Batal</Button>} />
            <Button type="submit">Perbarui</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
