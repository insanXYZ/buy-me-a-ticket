import { DocumentNode } from "@apollo/client"
import { InternalRefetchQueriesInclude } from "@apollo/client"
import { useMutation as mutation } from "@apollo/client/react"

export interface MutationProps {
  query: DocumentNode
  withToast?: boolean
  refetchQueries: InternalRefetchQueriesInclude
  onCompleted?: (data: any) => void
}

export function useMutation(props: MutationProps) {
  return mutation(
    props.query,
    {
      refetchQueries: props.refetchQueries,
      awaitRefetchQueries: true,
      onCompleted: props.onCompleted
    }
  )
}
