
const TM = 'https://app.ticketmaster.com/discovery/v2'

export async function searchEventsTM(q: string, city?: string) {
  const tmUrl = `${TM}/events.json?keyword=${encodeURIComponent(q)}${city?`&city=${encodeURIComponent(city)}`:''}&classificationName=music&apikey=${process.env.TICKETMASTER_API_KEY}`
  const tmRes = await fetch(tmUrl, { cache: 'no-store' })
  const tmjson = tmRes.ok ? await tmRes.json() : { _embedded: { events: [] } }

  const tmEvents = (tmjson?._embedded?.events || []).map((e: any) => ({
    id: `tm_${e.id}`,
    source: 'ticketmaster',
    title: e.name,
    datetime_local: e.dates?.start?.dateTime,
    venue: e._embedded?.venues?.[0]?.name,
    city: e._embedded?.venues?.[0]?.city?.name,
    url: e.url,
    price_low: e.priceRanges?.[0]?.min,
    price_avg: e.priceRanges?.[0]?.min && e.priceRanges?.[0]?.max ? (e.priceRanges[0].min + e.priceRanges[0].max)/2 : undefined
  }))

  return tmEvents
}

// placeholder series (replace with Supabase history later)
export async function stubSeries() {
  const now = new Date()
  return Array.from({length:7}).map((_,i)=>({ t: new Date(now.getTime() - (6-i)*24*3600*1000).toLocaleDateString(), price: Math.max(10, 40 + Math.round(Math.sin(i/2)*20)) }))
}
