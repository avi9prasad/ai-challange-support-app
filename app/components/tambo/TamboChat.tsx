"use client"

import { useState } from "react"

export function TamboChat() {
  const [input, setInput] = useState("")
  const [response, setResponse] = useState<any>(null)

  async function send() {
    const res = await fetch("/api/tambo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: input }),
    })

    const data = await res.json()

    // 🔍 PRINT RAW RESPONSE
    console.log("RAW RESPONSE FROM TAMBO:", data)

    setResponse(data)
  }

  return (
    <div className="space-y-3">
      <input
        className="border p-2 w-full"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe issue"
      />

      <button
        onClick={send}
        className="bg-black text-white px-4 py-2"
      >
        Send
      </button>

      {/* 🔍 SHOW RAW RESPONSE ON SCREEN */}
      {response && (
        <pre className="bg-gray-100 p-3 text-xs overflow-auto">
          {JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  )
}
