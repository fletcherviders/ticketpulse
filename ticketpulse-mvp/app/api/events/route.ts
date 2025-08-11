
import { NextResponse } from 'next/server'
import { searchEventsTM } from '@/lib/providers'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const city = searchParams.get('city') || undefined
  if (!q && !city) return NextResponse.json({ events: [] })
  const events = await searchEventsTM(q, city)
  return NextResponse.json({ events })
}
