import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { checkScanLimit } from '@/lib/plan'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const body = await req.json() as { businessId: string }
  if (!body.businessId) return NextResponse.json({ error: 'Missing businessId' }, { status: 400 })

  const business = await prisma.business.findUnique({
    where: { id: body.businessId },
    select: { userId: true },
  })
  if (!business) return NextResponse.json({ error: 'Business not found' }, { status: 404 })

  // Enforce monthly scan limit
  if (business.userId) {
    const { allowed, scansUsed, scansLimit } = await checkScanLimit(business.userId)
    if (!allowed) {
      return NextResponse.json(
        { error: 'limit_reached', scansUsed, scansLimit },
        { status: 429 }
      )
    }
  }

  const session = await prisma.reviewSession.create({
    data: { businessId: body.businessId },
  })
  return NextResponse.json({ sessionId: session.id })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json() as { sessionId: string; templateUsed: string }
  if (!body.sessionId) return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 })

  await prisma.reviewSession.update({
    where: { id: body.sessionId },
    data: { postedAt: new Date(), templateUsed: body.templateUsed },
  })
  return NextResponse.json({ ok: true })
}
