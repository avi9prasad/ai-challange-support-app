"use client"

import { TamboProvider } from "@tambo-ai/react"

export function AppTamboProvider({ children }: { children: React.ReactNode }) {
  return (
    <TamboProvider apiKey={process.env.NEXT_PUBLIC_TAMBO_KEY!}>
      {children}
    </TamboProvider>
  )
}
