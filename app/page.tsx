"use client"

import { AppTamboProvider } from "./components/tambo/TamboProvider"
import { TamboChat } from "./components/tambo/TamboChat"

export default function Home() {
  return (
    <AppTamboProvider>
      <main className="max-w-xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-bold">SupportSync AI</h1>
        <TamboChat />
      </main>
    </AppTamboProvider>
  )
}
