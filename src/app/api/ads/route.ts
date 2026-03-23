import { NextResponse } from 'next/server'
import { DEMO_ADS } from '@/lib/mock-data'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const search = searchParams.get('search') || ''
  const minRoas = parseFloat(searchParams.get('minRoas') || '0')
  const page = parseInt(searchParams.get('page') || '1')
  const pageSize = parseInt(searchParams.get('pageSize') || '10')

  let data = DEMO_ADS
  if (search) data = data.filter(a =>
    a.adName.toLowerCase().includes(search.toLowerCase()) ||
    a.campaignName.toLowerCase().includes(search.toLowerCase())
  )
  if (minRoas > 0) data = data.filter(a => a.roas >= minRoas)

  const total = data.length
  const paged = data.slice((page - 1) * pageSize, page * pageSize)

  return NextResponse.json({ ads: paged, total, page, pageSize })
}
