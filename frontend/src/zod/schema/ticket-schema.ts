import z from "zod";

export const CreateTicketCategorySchema = z.object({
  name: z.string().min(3)
})

export type CreateTicketCategoryInfer = z.infer<typeof CreateTicketCategorySchema>

export const UpdateTicketCategorySchema = z.object({
  name: z.string().min(3)
})

export type UpdateTicketCategoryInfer = z.infer<typeof UpdateTicketCategorySchema>
