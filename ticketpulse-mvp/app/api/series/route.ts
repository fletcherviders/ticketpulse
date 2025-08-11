
import { NextResponse } from 'next/server'
import { stubSeries } from '@/lib/providers'

export async function GET() {
  const data = await stubSeries()
  return NextResponse.json({ data })
}
