import z from "zod";

export const CreateTicketCategorySchema = z.object({
  name: z.string().min(3)
})

export type CreateTicketCategoryInfer = z.infer<typeof CreateTicketCategorySchema>
