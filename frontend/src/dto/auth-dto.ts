import { gql } from "@apollo/client";
import z from "zod";

export enum REGISTER_ROLE {
  User = "User",
  EventOrganizer = "EventOrganizer"
}

export const RegisterRequestSchema = z.object({
  name: z.string().min(3),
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


export const GRAPH_MUTATION_LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      success
      message
      token
    }
  }
`

export const GRAPH_MUTATION_REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      success
      message
    }
  }
`

export interface LoginResponse {
  login: {
    success: boolean
    message: string
    token: string
  }
}

export interface RegisterResponse {
  register: {
    success: boolean
    message: string
  }
}

