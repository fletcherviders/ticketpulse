
'use client'
import { useEffect, useMemo, useState } from 'react'
import SearchBar from '@/components/SearchBar'
import { KPI } from '@/components/KPI'
import PriceChart from '@/components/PriceChart'

type EventRow = {
  id: string
  source: 'ticketmaster'
  title: string
  datetime_local?: string
  venue?: string
  city?: string
  url?: string
  price_low?: number
  price_avg?: number
}

export default function Page() {
  const [events, setEvents] = useState<EventRow[]>([])
  const [selected, setSelected] = useState<EventRow | null>(null)
  const [series, setSeries] = useState<{t:string;price:number}[]>([])

  async function doSearch(q: string) {
    const res = await fetch(`/api/events?q=${encodeURIComponent(q)}`)
    const json = await res.json()
    setEvents(json.events)
    setSelected(json.events?.[0] || null)
  }

  useEffect(()=>{
    (async()=>{
      if (selected) {
        const res = await fetch(`/api/series`)
        const json = await res.json()
        setSeries(json.data)
      }
    })()
  }, [selected?.id])

  const kpis = useMemo(()=>{
    const count = events.length
    const priceChange = selected && series.length>1 ? ((series.at(-1)!.price - series[0].price)/series[0].price)*100 : 0
    const cities = new Set(events.map(e=>e.city).filter(Boolean)).size
    return { count, priceChange, cities }
  }, [events, series, selected])

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8">
        <div className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Concert Ticket <span className="bg-gradient-to-r from-brand-500 to-brand-600 bg-clip-text text-transparent">Intelligence</span>
        </div>
        <p className="mt-2 text-gray-600 max-w-2xl">Track live pricing and find the best time to buy tickets.</p>
      </header>

      <SearchBar onSearch={doSearch} />

      <section className="grid md:grid-cols-3 gap-4 mt-6">
        <KPI label="Avg Price Change (7d)" value={`${kpis.priceChange.toFixed(1)}%`} sub="sample trend for now" />
        <KPI label="Cities Found" value={`${kpis.cities}`} sub="current results" />
        <KPI label="Events Found" value={`${kpis.count}`} sub="matching your search" />
      </section>

      {selected && (
        <section className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="md:col-span-2">
            <PriceChart data={series} />
          </div>
          <div className="rounded-2xl bg-white shadow-soft p-6 space-y-2">
            <div className="text-lg font-semibold">{selected.title}</div>
            <div className="text-sm text-gray-600">{selected.venue} • {selected.city}</div>
            <div className="text-sm text-gray-500">{selected.datetime_local ? new Date(selected.datetime_local).toLocaleString(): 'Date TBA'}</div>
            <div className="pt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gray-50 p-3">
                <div className="text-xs text-gray-500">Lowest</div>
                <div className="text-xl font-semibold">{selected.price_low ? `$${Math.round(selected.price_low)}` : '—'}</div>
              </div>
              <div className="rounded-xl bg-gray-50 p-3">
                <div className="text-xs text-gray-500">Avg</div>
                <div className="text-xl font-semibold">{selected.price_avg ? `$${Math.round(selected.price_avg)}` : '—'}</div>
              </div>
            </div>
            <a href={selected.url} target="_blank" className="inline-flex mt-4 rounded-xl bg-gray-900 text-white px-4 py-2 text-sm">View Listing</a>
          </div>
        </section>
      )}

      <section className="mt-6 rounded-2xl bg-white shadow-soft p-4">
        <div className="mb-2 font-medium">Results</div>
        <div className="divide-y">
          {events.map((e)=> (
            <button key={e.id} onClick={()=>setSelected(e)} className={`w-full text-left py-3 px-2 hover:bg-gray-50 ${selected?.id===e.id ? 'bg-gray-50' : ''}`}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{e.title}</div>
                  <div className="text-xs text-gray-500">{e.venue} • {e.city} • TM</div>
                </div>
                <div className="text-sm">{e.price_low ? `$${Math.round(e.price_low)}` : '—'}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer className="py-10 text-center text-xs text-gray-500">
        TicketPulse · MVP using official Ticketmaster APIs.
      </footer>
    </main>
  )
}
