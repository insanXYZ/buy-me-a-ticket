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
