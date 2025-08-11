
'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function PriceChart({ data }: { data: { t: string; price: number }[] }) {
  return (
    <div className="rounded-2xl bg-white shadow-soft p-6">
      <div className="mb-3 font-medium">Recent Price Trend</div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="t" hide={false} tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={(v)=>`$${v}` as any} width={40} />
            <Tooltip formatter={(v)=>`$${v}`} labelClassName="text-xs"/>
            <Line type="monotone" dataKey="price" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
