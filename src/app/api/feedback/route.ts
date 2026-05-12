import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    businessId: string
    rating: number
    message: string
    contactName?: string
    contactEmail?: string
    contactPhone?: string
  }
  const { businessId, rating, message, contactName, contactEmail, contactPhone } = body

  if (!businessId || !rating || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const feedback = await prisma.privateFeedback.create({
    data: { businessId, rating, message, contactName, contactEmail, contactPhone },
  })

  return NextResponse.json({ ok: true, id: feedback.id })
}
