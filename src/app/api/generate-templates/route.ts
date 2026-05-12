import { NextRequest, NextResponse } from 'next/server'
import { generateReviewTemplates } from '@/lib/claude'
import { prisma } from '@/lib/prisma'
import { getBusinessLabel } from '@/lib/keywords'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    sessionId: string
    businessId: string
    rating: number
    keywords: string[]
    language?: string
  }
  const { sessionId, businessId, rating, keywords, language } = body

  if (!sessionId || !businessId || !rating || !keywords?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const business = await prisma.business.findUnique({ where: { id: businessId } })
  if (!business) return NextResponse.json({ error: 'Business not found' }, { status: 404 })

  await prisma.reviewSession.update({
    where: { id: sessionId },
    data: { rating, keywords: JSON.stringify(keywords) },
  })

  try {
    const templates = await generateReviewTemplates({
      businessName: business.name,
      businessType: getBusinessLabel(business.type),
      rating,
      keywords,
      language: language ?? 'en',
    })
    return NextResponse.json({ templates })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[generate-templates] error:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
