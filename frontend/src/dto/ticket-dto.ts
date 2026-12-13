import { gql } from "@apollo/client";
import { GRAPH_FRAGMENT_USER } from "./user-dto";


// id: Int!
// name: String!
export const GRAPH_FRAGMENT_TICKET_CATEGORY = gql`
  fragment TicketCategoryFragment on TicketCategory {
    id
    name
  }
`

// id: Int!
// title: String!
// slug: String!
// description: String!
// location: String!
// event_date: String!
// event_start_time: String!
// event_end_time: String!
// term_and_condition: String!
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

// id: Int!
// name: String!
// price: Int!
// perks: [String!]!
// quota: Int!
// active: Boolean!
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
    ticket_variants {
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
