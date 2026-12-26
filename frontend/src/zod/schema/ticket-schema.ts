import z from "zod";

export const CreateTicketCategorySchema = z.object({
  name: z.string().min(3)
})

export type CreateTicketCategoryInfer = z.infer<typeof CreateTicketCategorySchema>

export const UpdateTicketCategorySchema = z.object({
  name: z.string().min(3)
})

export type UpdateTicketCategoryInfer = z.infer<typeof UpdateTicketCategorySchema>

export const ReviewTicketApprovalSchema = z.object({
  status: z.enum(["reject", "accept"]),
  reason: z.string().max(255)
})

export type ReviewTicketApprovalInfer = z.infer<typeof ReviewTicketApprovalSchema>

export const TicketDetailRequestSchema = z
  .object({
    title: z.string().min(8),
    description: z.string().min(10),
    location: z.string().min(3),
    line_ups: z.string().array(),
    event_date: z.iso.date(),
    event_start_time: z.iso.time({ precision: -1 }),
    event_end_time: z.iso.time({ precision: -1 }),
    term_and_condition: z.string().min(1),
    image: z.string().min(1),
  })
  .refine((data) => data.event_end_time > data.event_start_time, {
    message: "Waktu selesai harus lebih akhir dari waktu mulai",
    path: ["event_end_time"],
  });

export type TicketDetailRequestInfer = z.infer<typeof TicketDetailRequestSchema>;

export const TicketVariantRequestSchema = z.object({
  name: z.string().min(3),
  price: z.number().int().min(0),
  perks: z.array(z.string()).min(1),
  quota: z.number().int().min(0),
});

export type TicketVariantRequestInfer = z.infer<typeof TicketVariantRequestSchema>;

export const CreateTicketRequestSchema = z.object({
  category_id: z.number().int().min(0),
  ticket_detail: TicketDetailRequestSchema,
  ticket_variants: z.array(TicketVariantRequestSchema).min(1),
});

export type CreateTicketRequestInfer = z.infer<typeof CreateTicketRequestSchema>;
