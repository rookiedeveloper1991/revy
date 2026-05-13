import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

const ADMIN_ID = process.env.ADMIN_CLERK_ID ?? 'user_3DcojZDDKfbsIGg43hxlyOBYBQU'

export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId || userId !== ADMIN_ID) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { clerkId, plan } = await req.json() as { clerkId: string; plan: string }
  if (!clerkId || !['free', 'pro'].includes(plan)) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  await prisma.user.upsert({
    where: { clerkId },
    create: { clerkId, plan },
    update: { plan },
  })

  return NextResponse.json({ ok: true })
}
