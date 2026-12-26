
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TicketVariantRequestInfer, TicketVariantRequestSchema } from "@/zod/schema/ticket-schema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import TagInput from "@/components/tag-input";

interface DialogCreateTicketVariantProps {
  onSubmit: (data: TicketVariantRequestInfer) => void
  open: boolean
  setOpen: (b: boolean) => void
}

export default function DialogCreateTicketVariant({ onSubmit, open, setOpen }: DialogCreateTicketVariantProps) {
  const form = useForm<TicketVariantRequestInfer>({
    resolver: zodResolver(TicketVariantRequestSchema),
    defaultValues: {
      name: "",
      perks: [],
      price: 0,
      quota: 0
    }
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="min-w-2xl">
        <form onSubmit={form.handleSubmit((v) => {
          form.reset()
          onSubmit(v)
        })} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Tambah Jenis Tiket</DialogTitle>
          </DialogHeader>
          <FieldGroup>

            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Nama</FieldLabel>
                  <Input {...field} />
                  {fieldState.invalid && (
                    <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="price"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Harga</FieldLabel>
                  <Input {...field} type="number" onChange={(v) => field.onChange(parseInt(v.currentTarget.value))} />
                  {fieldState.invalid && (
                    <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />


            <Controller
              name="quota"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Quota</FieldLabel>
                  <Input {...field} type="number" onChange={(v) => field.onChange(parseInt(v.currentTarget.value))} />
                  {fieldState.invalid && (
                    <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />


            <Controller
              name="perks"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Benefit</FieldLabel>
                  <TagInput onChange={(tags) =>
                    field.onChange(tags)
                  } />
                  {fieldState.invalid && (
                    <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Batal</Button>} />
            <Button type="submit">Tambah</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

