import { NextResponse } from 'next/server'
import { DEMO_KPI, generateTrendData } from '@/lib/mock-data'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type') || 'kpi'

  if (type === 'trend') {
    const days = parseInt(searchParams.get('days') || '30')
    return NextResponse.json({ trend: generateTrendData(days) })
  }

  return NextResponse.json({ kpi: DEMO_KPI })
}
