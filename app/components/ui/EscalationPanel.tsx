export function EscalationPanel() {
  return (
    <div className="p-4 bg-red-100 rounded shadow">
      <h3 className="font-bold text-red-700">
        Escalation Required
      </h3>

      <button className="mt-2 bg-red-600 text-white px-3 py-1 rounded">
        Notify Manager
      </button>
    </div>
  )
}
