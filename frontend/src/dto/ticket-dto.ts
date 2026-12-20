import { BaseResponse } from "./dto"

export interface CreateTicketCategoryResponse {
  createTicketCategory: BaseResponse
}

export interface TicketCategory {
  id: number
  name: string
}

export interface QueryTicketCategoriesResponse {
  ticketCategories: BaseResponse & {
    data: TicketCategory[]
  }
}
