import { gql } from "@apollo/client";
import { GRAPH_BASE_RESPONSE } from "./graph";
import { GRAPH_FRAGMENT_USER } from "./user-graph";

export const GRAPH_FRAGMENT_TICKET_CATEGORY = gql`
  fragment TicketCategoryFragment on TicketCategory {
    id
    name
  }
`
export const GRAPH_FIELD_TICKET_CATEGORY = `
  id
  name
`


export const GRAPH_FRAGMENT_TICKET_DETAIL = gql`
  fragment TicketDetailFragment on TicketDetail {
    id
    title
    slug
    description
    location
    event_date
    event_start_time
    event_end_time
    term_and_condition
  }
`
export const GRAPH_FRAGMENT_TICKET_VARIANT = gql`
  fragment TicketVariantFragment on TicketVariant {
    id
    name
    price
    perks
    quota
    active
  }
`

export const GRAPH_FRAGMENT_TICKET = gql`
  fragment TicketFragment on Ticket {
    id
    ticket_category {
      ...TicketCategoryFragment
    }
    organizer {
      ...UserFragment
    }
    ticket_detail {
      ...TicketDetailFragment
    }
    ticket_variants @skip(if: $skip_ticket_variants) {
      ...TicketVariantFragment
    } 
  }
  ${GRAPH_FRAGMENT_TICKET_CATEGORY}
  ${GRAPH_FRAGMENT_USER}
  ${GRAPH_FRAGMENT_TICKET_DETAIL}
  ${GRAPH_FRAGMENT_TICKET_VARIANT}
`

export const GRAPH_QUERY_TICKETS_EO = gql`
  query TicketsEO {
    ticketsEO {
      ...TicketFragment
    }
  }

  ${GRAPH_FRAGMENT_TICKET}
`

export const GRAPH_QUERY_TICKETS_ADMIN = gql`
  query TicketsAdmin {
    tickets {
      ...TicketFragment
    }
  }

  ${GRAPH_FRAGMENT_TICKET}
`

export const GRAPH_MUTATION_CREATE_TICKET_CATEGORY = gql`
  mutation CreateTicketCategory($input: CreateTicketCategoryInput!) {
    createTicketCategory(input: $input) {
      ${GRAPH_BASE_RESPONSE}
    }
  }
`

export const GRAPH_QUERY_TICKET_CATEGORY = gql`
  query TicketCategories {
    ticketCategories {
      ${GRAPH_BASE_RESPONSE}
      data {
        ${GRAPH_FIELD_TICKET_CATEGORY}
        number_of_tickets
      }
    }
  }

`

export const GRAPH_MUTATION_UPDATE_TICKET_CATEGORY = gql`
  mutation UpdateTicketCategory($input: UpdateTicketCategoryInput!, $ticket_category_id: Int!) {
    updateTicketCategory(input: $input, ticket_category_id: $ticket_category_id) {
      ${GRAPH_BASE_RESPONSE}
    }
  }
`

export const GRAPH_MUTATION_REVIEW_TICKET_APPROVAL = gql`
  mutation ReviewTicketApproval($ticket_approval_id: Int!, $input: ReviewTicketApprovalInput!) {
    reviewTicketApproval(ticket_approval_id: $ticket_approval_id, input: $input) {
      ${GRAPH_BASE_RESPONSE}
    }
  }
`


export const GRAPH_MUTATION_DELETE_TICKET_CATEGORY = gql`
  mutation DeleteTicketCategory($ticket_category_id: Int!) {
    deleteTicketCategory(ticket_category_id: $ticket_category_id) {
      ${GRAPH_BASE_RESPONSE}
    }
  }
`

export const GRAPH_FRAGMENT_TICKET_APPROVAL = gql`
  fragment TicketApprovalFragment on TicketApproval {
    id
    status
    created_at
    ticket {
      ...TicketFragment
    }
  }

  ${GRAPH_FRAGMENT_TICKET}
`

export const GRAPH_QUERY_TICKET_APPROVALS_ADMIN = gql`
  query TicketApprovalsAdmin($skip_ticket_variants: Boolean = true) {
    ticketApprovalsAdmin {
      ${GRAPH_BASE_RESPONSE}
      data {
        ...TicketApprovalFragment
      }
    }
  }

  ${GRAPH_FRAGMENT_TICKET_APPROVAL}
`

export const GRAPH_MUTATION_CREATE_TICKET = gql`
  mutation CreateTicket($input: CreateTicketInput!){
    createTicketInput(input:$input){
      ${GRAPH_BASE_RESPONSE}
    }
  }
`
