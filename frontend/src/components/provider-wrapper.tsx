import { ReactNode } from "react";
import { TooltipProvider } from "./ui/tooltip";
import GraphProvider from "@/providers/apollo-provider";

export default function ProviderWrapper({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <GraphProvider>
        {children}
      </GraphProvider>
    </TooltipProvider>
  )
}
