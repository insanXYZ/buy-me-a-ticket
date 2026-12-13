"use client"

import { TooltipProvider } from "@/components/ui/tooltip";
import GraphProvider from "@/providers/apollo-provider";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <GraphProvider>
        {children}
      </GraphProvider>
    </TooltipProvider>
  )
} 
