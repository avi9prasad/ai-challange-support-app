export function CustomerProfileCard({ name = "Customer", tier = "Free" }: any) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-bold">{name}</h3>
      <p>Tier: {tier}</p>
    </div>
  )
}
