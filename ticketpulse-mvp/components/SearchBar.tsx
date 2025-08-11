
'use client'
import { useState } from 'react'

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('')
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white shadow-soft p-3">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search artists, venues, or cities..."
        className="flex-1 outline-none px-2 py-2 text-sm"
      />
      <button onClick={() => onSearch(q)} className="rounded-xl bg-gray-900 text-white px-4 py-2 text-sm">Search</button>
    </div>
  )
}
