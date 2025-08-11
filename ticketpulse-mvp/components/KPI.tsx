
export function KPI({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-white shadow-soft p-6 hover:shadow-lg transition">
      <div className="text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-sm text-gray-500">{label}</div>
      {sub && <div className="mt-3 text-xs text-gray-400">{sub}</div>}
    </div>
  )
}
