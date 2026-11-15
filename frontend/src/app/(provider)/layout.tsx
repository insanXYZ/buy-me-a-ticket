"use client"

import ProviderWrapper from "@/components/provider-wrapper";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <ProviderWrapper>
      {children}
    </ProviderWrapper>
  )
} 
