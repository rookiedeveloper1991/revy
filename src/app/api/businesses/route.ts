import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

function slugify(name: string, id: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 40)
  return `${base}-${id.slice(-6)}`
}

export async function GET() {
  const businesses = await prisma.business.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { sessions: true, feedback: true } },
      sessions: { select: { rating: true, postedAt: true } },
    },
  })
  return NextResponse.json(businesses)
}

export async function POST(req: NextRequest) {
  const body = await req.json() as { name: string; type: string; googleUrl: string }
  const { name, type, googleUrl } = body

  if (!name || !type || !googleUrl) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const tempId = Math.random().toString(36).slice(2, 8)
  const slug = slugify(name, tempId)

  const business = await prisma.business.create({
    data: { name, type, googleUrl, slug },
  })

  return NextResponse.json(business, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const body = await req.json() as { name?: string; type?: string; googleUrl?: string }
  await prisma.business.update({
    where: { id },
    data: {
      ...(body.name && { name: body.name }),
      ...(body.type && { type: body.type }),
      ...(body.googleUrl && { googleUrl: body.googleUrl }),
    },
  })
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  await prisma.business.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
