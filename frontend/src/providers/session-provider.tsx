import { createContext, ReactNode, useEffect, useState } from "react";
import { useQuery } from "@apollo/client/react/compiled";
import { GRAPH_QUERY_ME } from "@/graph/user-graph";
import { MeResponse } from "@/dto/user-dto";

export interface UserSession {
  id: number
  name: string
  email: string
  role: string
}

export type SessionContextType = {
  user: UserSession | undefined
  refetchUser: () => void
  loading: boolean
}

export const SessionContext = createContext<SessionContextType | undefined>(undefined)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | undefined>(undefined)
  const { data, loading, error, refetch } = useQuery(GRAPH_QUERY_ME)

  useEffect(() => {
    if (!loading && !error && data) {
      const meResponse = data as MeResponse
      setUser(meResponse.me.user as UserSession)
    }
  }, [data, loading, error])


  return (
    <SessionContext.Provider value={{
      user,
      refetchUser: refetch,
      loading
    }}>
      {children}
    </SessionContext.Provider>
  )
}
