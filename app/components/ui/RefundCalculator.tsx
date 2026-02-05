export function RefundCalculator({ amount = 2999 }: any) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold">Refund Calculator</h3>
      <p>Amount: ₹{amount}</p>

      <button className="mt-2 bg-green-600 text-white px-3 py-1 rounded">
        Approve Refund
      </button>
    </div>
  )
}
