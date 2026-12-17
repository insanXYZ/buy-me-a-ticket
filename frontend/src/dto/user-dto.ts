import { gql } from "@apollo/client";
import { BaseResponse, GRAPH_BASE_RESPONSE } from "./dto";

export const GRAPH_FRAGMENT_USER = gql`
  fragment UserFragment on User {
    id
    name
    email
    role
  }
`

export const GRAPH_QUERY_ME = gql`
  query Me{
    me {
      ${GRAPH_BASE_RESPONSE}
      user {
        ...UserFragment
      }
    }
  }

  ${GRAPH_FRAGMENT_USER}
`

export interface MeResponse {
  me: BaseResponse & {
    user: {
      id: number
      name: string
      email: string
      role: string
    }
  }
}
