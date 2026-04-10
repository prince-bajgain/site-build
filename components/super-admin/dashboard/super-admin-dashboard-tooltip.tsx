export function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-primary-6 text-white text-xs rounded-sm px-3 py-2 shadow-lg">
        <p className="font-semibold">{label}</p>
        <p>Rs {payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}
