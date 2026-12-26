import { BaseResponse } from "./dto"
import { User } from "./user-dto"

export interface CreateTicketCategoryResponse {
  createTicketCategory: BaseResponse
}

export interface UpdateTicketCategoryResponse {
  updateTicketCategory: BaseResponse
}

export interface DeleteTicketCategoryResponse {
  deleteTicketCategory: BaseResponse
}

export interface TicketCategory {
  id: number
  name: string
}

export interface ItemQueryTicketCategoriesResponse extends TicketCategory {
  number_of_tickets: number
}

export interface QueryTicketCategoriesResponse {
  ticketCategories: BaseResponse & {
    data: ItemQueryTicketCategoriesResponse[]
  }
}

export interface TicketDetail {
  id: number
  title: string
  slug: string
  description: string
  location: string
  event_date: string
  event_start_time: string
  event_end_time: string
  term_and_condition: string
  image: string
}

export interface TicketVariant {
  id: number
  name: string
  price: number
  perks: string[]
  quota: number
  active: boolean
}

export interface Ticket {
  id: number
  ticket_category: TicketCategory
  organizer: User
  ticket_detail: TicketDetail
  ticket_variants: TicketVariant[]
}

export interface TicketApproval {
  id: number
  ticket_id: number
  status: string
  created_at: string
  ticket: Ticket
}

export interface QueryTicketApprovalsResponse {
  ticketApprovalsAdmin: BaseResponse & {
    data: TicketApproval[]
  }
}

export enum ReviewTicketApprovalStatus {
  Accept = "accept",
  Reject = "reject"
}

export interface ReviewTicketApprovalResponse {
  reviewTicketApproval: BaseResponse
}

export interface UploadTicketBannerResponse {
  message: string
  data: {
    filepath: string
  }
}
