"use client"

import { Field, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet } from "@/components/ui/field";
import { CreateTicketRequestInfer, CreateTicketRequestSchema } from "@/zod/schema/ticket-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useMutation, useQuery } from "@apollo/client/react";
import { GRAPH_MUTATION_CREATE_TICKET, GRAPH_QUERY_TICKET_CATEGORY } from "@/graph/ticket-graph";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ReactQuill from "react-quill-new";
import { DatePicker } from "@/components/ui/date-picker";
import { DateTime } from "luxon";
import { QueryTicketCategoriesResponse } from "@/dto/ticket-dto";
import 'react-quill-new/dist/quill.snow.css';
import { MainTitle } from "../main";
import { Separator } from "@/components/ui/separator";
import ButtonCreate from "../button-create-item";
import TagInput from "@/components/tag-input";
import DialogCreateTicketVariant from "./dialog-create-ticket-variant";
import TicketVariantCard from "./ticket-variant-card";
import { Button } from "@/components/ui/button";

export default function CreateTicketPage() {
  const ticketCategory = useQuery(GRAPH_QUERY_TICKET_CATEGORY)
  const [createTicket, { loading, data }] = useMutation(GRAPH_MUTATION_CREATE_TICKET)
  const [openAddTicketVariant, setOpenAddTicketVariant] = useState<boolean>(false)

  const form = useForm<CreateTicketRequestInfer>({
    resolver: zodResolver(CreateTicketRequestSchema),
    defaultValues: {
      category_id: undefined,
      ticket_detail: {
        description: "",
        event_date: "",
        event_end_time: "",
        event_start_time: "",
        image: "",
        line_ups: undefined,
        location: "",
        term_and_condition: "",
        title: ""
      }
    }
  })

  const fieldArray = useFieldArray({
    control: form.control,
    name: "ticket_variants"
  })

  const onSubmit = (data: CreateTicketRequestInfer) => {
    console.log(data)
  }
  const onError = (errors: any) => {
    console.log("Field yang error:", errors)
  }



  return (
    <>
      <MainTitle title="Buat Tiket" description="Masukan detail dan jenis tiket, tekan simpan jika sudah sesuai" />
      <Separator className="my-1" />
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit, onError)}>
        <div className="grid grid-cols-3 gap-3">
          <FieldGroup className="col-span-3">
            <FieldSet>
              <FieldLegend className="data-[variant=legend]:text-lg font-semibold">
                Detail Tiket
              </FieldLegend>
              <FieldGroup>
                <Controller
                  name="ticket_detail.title"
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
                <Controller
                  name="category_id"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <Label>Kategori</Label>
                      <Select disabled={ticketCategory.loading} onValueChange={(v) => field.onChange(v)}>
                        <SelectTrigger className="w-full">
                          <SelectValue className="w-full" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {(ticketCategory.data ? (ticketCategory.data as QueryTicketCategoriesResponse).ticketCategories.data : []).map(item => (
                              <SelectItem key={item.id} value={item.id}>
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="ticket_detail.location"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <Label>Lokasi</Label>
                      <Input {...field} />
                      {fieldState.invalid && (
                        <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="ticket_detail.line_ups"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <Label>Line Ups</Label>
                      <TagInput {...field} onChange={(tags) => {
                        form.setValue(
                          "ticket_detail.line_ups",
                          tags,
                          { shouldValidate: true }
                        );
                      }} />
                      {fieldState.invalid && (
                        <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />


                <Controller
                  name="ticket_detail.description"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <Label>Deskripsi</Label>
                      <Input {...field} />
                      {fieldState.invalid && (
                        <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="ticket_detail.event_date"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <Label>Tanggal Acara</Label>
                      <DatePicker date={field.value != "" ? DateTime.fromISO(field.value).toJSDate() : undefined} setDate={(d) => {
                        if (d == undefined) {
                          field.onChange(undefined)
                        } else {
                          const iso = DateTime.fromJSDate(d).toISODate()
                          field.onChange(iso)
                        }
                      }} />
                      {fieldState.invalid && (
                        <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    name="ticket_detail.event_start_time"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <Label>Dimulai Jam</Label>
                        <Input {...field} type="time" />
                        {fieldState.invalid && (
                          <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="ticket_detail.event_end_time"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <Label>Sampai</Label>
                        <Input {...field} type="time" />
                        {fieldState.invalid && (
                          <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                <Controller
                  name="ticket_detail.term_and_condition"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <Label>Syarat dan Ketentuan</Label>
                      <ReactQuill theme="snow"
                        className="flex flex-col [&_.ql-container]:flex-1 [&_.ql-editor]:min-h-[250px]"
                        {...field} />
                      {fieldState.invalid && (
                        <FieldError className="mt-1.5 text-xs text-red-600" errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </FieldSet>
            <FieldSeparator className="my-1" />
            <FieldSet className="pt-0">
              <div className="flex justify-between items-center">
                <FieldLegend className="data-[variant=legend]:text-lg font-semibold">
                  Jenis Tiket
                </FieldLegend>
                <ButtonCreate onClick={() => setOpenAddTicketVariant(true)} />
              </div>
              {fieldArray.fields.map(item => (
                <TicketVariantCard key={item.id} ticketVariant={item} onDelete={() => {
                  fieldArray.remove(parseInt(item.id))
                }} />
              ))}
            </FieldSet>
            <div className="flex justify-end">
              <div className="flex gap-4 items-center">
                <Button variant={"outline"} type="button">Batal</Button>
                <Button type="submit">Simpan</Button>
              </div>
            </div>
          </FieldGroup>
        </div>
      </form>


      <DialogCreateTicketVariant onSubmit={(data) => {
        fieldArray.append({
          name: data.name,
          perks: data.perks,
          price: data.price,
          quota: data.quota
        })

        setOpenAddTicketVariant(false)

      }} open={openAddTicketVariant} setOpen={setOpenAddTicketVariant} />

    </>
  )
}
