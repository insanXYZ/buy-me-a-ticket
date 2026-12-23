"use client"

import { Button } from "@/components/ui/button"
import { ToastSuccess } from "@/components/toast"
import { ReviewTicketApprovalResponse, TicketApproval } from "@/dto/ticket-dto"
import { GRAPH_MUTATION_REVIEW_TICKET_APPROVAL, GRAPH_QUERY_TICKET_APPROVALS_ADMIN } from "@/graph/ticket-graph"
import { useMutation } from "@/hooks/apollo"
import { Controller, useForm } from "react-hook-form"
import { ReviewTicketApprovalInfer, ReviewTicketApprovalSchema } from "@/zod/schema/ticket-schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"

interface DialogEditTicketCategoryProps {
  ticketApproval: TicketApproval
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function DialogReviewTicketApproval({ ticketApproval, open, onOpenChange }: DialogEditTicketCategoryProps) {
  const [reviewTicketCategory] = useMutation({
    query: GRAPH_MUTATION_REVIEW_TICKET_APPROVAL,
    refetchQueries: [
      { query: GRAPH_QUERY_TICKET_APPROVALS_ADMIN }
    ],
    onCompleted: (data: ReviewTicketApprovalResponse) => {
      ToastSuccess(data.reviewTicketApproval.message)
      form.reset()
      onOpenChange(false)
    }
  })

  const form = useForm<ReviewTicketApprovalInfer>({
    resolver: zodResolver(ReviewTicketApprovalSchema),
    defaultValues: {
      status: "accept",
      reason: ""
    }
  })

  const onSubmit = (data: ReviewTicketApprovalInfer) => {
    reviewTicketCategory({
      variables: {
        ticket_approval_id: ticketApproval.id,
        input: data
      }
    })
  }


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Tinjau Persetujuan Tiket</DialogTitle>
            <DialogDescription>
              Persetujuan tidak akan bisa dirubah atau dihapus setelah di simpan.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <Label>Status</Label>
                  <RadioGroup {...field} defaultValue="accept" className="w-fit">
                    <Field orientation="horizontal">
                      <RadioGroupItem value="accept" id="desc-r1" />
                      <FieldContent>
                        <FieldLabel htmlFor="desc-r1">Terima</FieldLabel>
                        <FieldDescription>
                          Terima persetujuan dan rilis tiket
                        </FieldDescription>
                      </FieldContent>
                    </Field>
                    <Field orientation="horizontal">
                      <RadioGroupItem value="reject" id="desc-r2" />
                      <FieldContent>
                        <FieldLabel htmlFor="desc-r2">Tolak</FieldLabel>
                        <FieldDescription>Tolak persetujuan dan berikan alasan</FieldDescription>
                      </FieldContent>
                    </Field>
                  </RadioGroup>
                  {fieldState.invalid && (
                    <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {form.watch("status") == "reject" && (
              <Controller
                name="reason"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <Label>Alasan</Label>
                    <Textarea placeholder="Tulis alasan disini..." {...field} />
                    {fieldState.invalid && (
                      <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

            )}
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
