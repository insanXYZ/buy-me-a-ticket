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
import { CreateTicketCategoryInfer, CreateTicketCategorySchema } from "@/zod/schema/ticket-schema"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import ButtonCreate from "../../button-create-item"
import { ToastError, ToastSuccess } from "@/components/toast"
import { CreateTicketCategoryResponse } from "@/dto/ticket-dto"
import { GRAPH_MUTATION_CREATE_TICKET_CATEGORY, GRAPH_QUERY_TICKET_CATEGORY } from "@/graph/ticket-graph"
import { useMutation } from "@/hooks/apollo"

export default function ButtonCreateTicketCategory() {
  const [createTicketCategory, { loading, data, error }] = useMutation({
    query: GRAPH_MUTATION_CREATE_TICKET_CATEGORY,
    refetchQueries: [
      { query: GRAPH_QUERY_TICKET_CATEGORY }
    ]
  })

  const [open, setOpen] = useState<boolean>(false)

  const form = useForm<CreateTicketCategoryInfer>({
    resolver: zodResolver(CreateTicketCategorySchema),
    defaultValues: {
      name: ""
    }
  })

  const onSubmit = (data: CreateTicketCategoryInfer) => {
    createTicketCategory({
      variables: {
        input: data
      }
    })
  }

  useEffect(() => {
    if (!loading && data) {
      const res = data as CreateTicketCategoryResponse
      if (!error) {
        ToastSuccess(res.createTicketCategory.message)
        form.reset()
        setOpen(false)
      } else {
        ToastError(res.createTicketCategory.message)
      }
    }
  }, [loading, error])


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <ButtonCreate onClick={() => setOpen(!open)} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Tambah Kategori</DialogTitle>
            <DialogDescription>
              Buat kategori baru. Tekan simpan jika sudah sesuai.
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
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
