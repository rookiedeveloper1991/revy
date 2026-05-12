import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

// POST /api/track — create a new session when funnel loads
export async function POST(req: NextRequest) {
  const body = await req.json() as { businessId: string }
  if (!body.businessId) return NextResponse.json({ error: 'Missing businessId' }, { status: 400 })

  const session = await prisma.reviewSession.create({
    data: { businessId: body.businessId },
  })
  return NextResponse.json({ sessionId: session.id })
}

// PATCH /api/track — mark session as posted to Google
export async function PATCH(req: NextRequest) {
  const body = await req.json() as { sessionId: string; templateUsed: string }
  if (!body.sessionId) return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 })

  await prisma.reviewSession.update({
    where: { id: body.sessionId },
    data: { postedAt: new Date(), templateUsed: body.templateUsed },
  })
  return NextResponse.json({ ok: true })
}
