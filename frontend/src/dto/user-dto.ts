import { gql } from "@apollo/client";

export const GRAPH_FRAGMENT_USER = gql`
  fragment UserFragment on User {
    id
    name
    email
    role
  }
`
