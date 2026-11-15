import z from "zod";

export enum REGISTER_ROLE {
  User = "User",
  EventOrganizer = "EventOrganizer"
}

export const RegisterRequestSchema = z.object({
  name: z.string(),
  role: z.enum(REGISTER_ROLE),
  email: z.email(),
  password: z.string().min(8)
})

export type RegisterRequestInfer = z.infer<typeof RegisterRequestSchema>

export const LoginRequestSchema = z.object({
  email: z.email(),
  password: z.string().min(8)
})


export type LoginRequestInfer = z.infer<typeof LoginRequestSchema>

export interface LoginResponse {
  login: {
    success: boolean
    message: string
    token: string
  }
}
