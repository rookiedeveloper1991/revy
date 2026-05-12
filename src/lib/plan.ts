import { prisma } from './prisma'

export const PLAN_LIMITS = {
  free: 10,
  pro: 100,
} as const

export type Plan = keyof typeof PLAN_LIMITS

export async function getOrCreateUser(clerkId: string) {
  return prisma.user.upsert({
    where: { clerkId },
    create: { clerkId, plan: 'free' },
    update: {},
  })
}

export async function getMonthlyScans(clerkId: string): Promise<number> {
  const start = new Date()
  start.setDate(1)
  start.setHours(0, 0, 0, 0)

  const businesses = await prisma.business.findMany({
    where: { userId: clerkId },
    select: { id: true },
  })
  if (!businesses.length) return 0

  return prisma.reviewSession.count({
    where: {
      businessId: { in: businesses.map(b => b.id) },
      createdAt: { gte: start },
    },
  })
}

export async function checkScanLimit(clerkId: string) {
  const user = await getOrCreateUser(clerkId)
  const scansUsed = await getMonthlyScans(clerkId)
  const scansLimit = PLAN_LIMITS[user.plan as Plan] ?? PLAN_LIMITS.free

  return {
    allowed: scansUsed < scansLimit,
    scansUsed,
    scansLimit,
    plan: user.plan as Plan,
  }
}
