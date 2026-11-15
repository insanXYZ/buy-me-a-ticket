import { gql } from "@apollo/client";

export const LOGIN_REQUEST_GRAPH = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      success
      message
      token
    }
  }
`

export const REGISTER_REQUEST_GRAPH = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      success
      message
    }
  }
`
