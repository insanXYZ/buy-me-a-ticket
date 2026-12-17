import { SessionContext, SessionContextType } from "@/providers/session-provider";
import { useContext } from "react";

export default function useSession(): SessionContextType {
  const session = useContext(SessionContext)

  if (!session) {
    throw new Error("useSession should be in UserProvider");
  }

  return session
}
