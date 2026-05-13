import { auth, clerkClient } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { PLAN_LIMITS } from '@/lib/plan'
import AdminActions from './AdminActions'

export const dynamic = 'force-dynamic'

const ADMIN_ID = process.env.ADMIN_CLERK_ID ?? 'user_3DcojZDDKfbsIGg43hxlyOBYBQU'

async function getAdminData() {
  const start = new Date()
  start.setDate(1)
  start.setHours(0, 0, 0, 0)

  // Get all businesses with session counts
  const businesses = await prisma.business.findMany({
    include: {
      _count: { select: { sessions: true, feedback: true } },
      sessions: {
        where: { createdAt: { gte: start } },
        select: { id: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  // Get all DB users
  const dbUsers = await prisma.user.findMany()
  const planMap = Object.fromEntries(dbUsers.map(u => [u.clerkId, u.plan]))

  // Group businesses by userId
  const byUser: Record<string, typeof businesses> = {}
  for (const b of businesses) {
    if (!b.userId) continue
    if (!byUser[b.userId]) byUser[b.userId] = []
    byUser[b.userId].push(b)
  }

  // Fetch Clerk profiles for all unique userIds
  const clerkIds = Object.keys(byUser)
  const clerkUsers = await Promise.all(
    clerkIds.map(id =>
      clerkClient.users.getUser(id).catch(() => null)
    )
  )

  const rows = clerkIds.map((clerkId, i) => {
    const clerkUser = clerkUsers[i]
    const userBusinesses = byUser[clerkId] ?? []
    const monthlyScans = userBusinesses.reduce((sum, b) => sum + b.sessions.length, 0)
    const totalScans = userBusinesses.reduce((sum, b) => sum + b._count.sessions, 0)
    const totalFeedback = userBusinesses.reduce((sum, b) => sum + b._count.feedback, 0)
    const plan = (planMap[clerkId] ?? 'free') as 'free' | 'pro'
    const limit = PLAN_LIMITS[plan]

    return {
      clerkId,
      name: clerkUser
        ? `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim() || 'No name'
        : 'Unknown',
      email: clerkUser?.emailAddresses?.[0]?.emailAddress ?? '—',
      plan,
      businesses: userBusinesses.length,
      monthlyScans,
      limit,
      totalScans,
      totalFeedback,
      joinedAt: clerkUser?.createdAt
        ? new Date(clerkUser.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        : '—',
    }
  })

  // Summary stats
  const totalUsers = clerkIds.length
  const proUsers = rows.filter(r => r.plan === 'pro').length
  const totalBusinesses = businesses.filter(b => b.userId).length
  const totalMonthlyScans = rows.reduce((sum, r) => sum + r.monthlyScans, 0)
  const nearLimit = rows.filter(r => r.monthlyScans >= Math.floor(r.limit * 0.8)).length

  return { rows, totalUsers, proUsers, totalBusinesses, totalMonthlyScans, nearLimit }
}

export default async function AdminPage() {
  const { userId } = auth()
  if (!userId || userId !== ADMIN_ID) redirect('/dashboard')

  const { rows, totalUsers, proUsers, totalBusinesses, totalMonthlyScans, nearLimit } = await getAdminData()

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-sm">R</div>
          <span className="font-bold text-lg">Revy</span>
          <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-semibold">Admin</span>
        </div>
        <a href="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">← Dashboard</a>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admin Overview</h1>
          <p className="text-gray-400 mt-1 text-sm">All users, plans, and usage at a glance.</p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
          {[
            { label: 'Total Users', value: totalUsers, color: 'text-white' },
            { label: 'Pro Users', value: proUsers, color: 'text-violet-400' },
            { label: 'Free Users', value: totalUsers - proUsers, color: 'text-gray-300' },
            { label: 'Total Businesses', value: totalBusinesses, color: 'text-cyan-400' },
            { label: 'Scans This Month', value: totalMonthlyScans, color: 'text-green-400' },
          ].map(s => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {nearLimit > 0 && (
          <div className="mb-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl px-5 py-3 flex items-center gap-3">
            <span className="text-amber-400">⚠️</span>
            <span className="text-sm text-amber-300">
              <strong>{nearLimit}</strong> user{nearLimit > 1 ? 's are' : ' is'} at 80%+ of their scan limit this month — potential upgrade opportunity.
            </span>
          </div>
        )}

        {/* Users table */}
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10">
            <h2 className="font-bold text-white">{rows.length} Users</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="text-left px-6 py-3 font-semibold">User</th>
                  <th className="text-left px-6 py-3 font-semibold">Plan</th>
                  <th className="text-left px-6 py-3 font-semibold">Businesses</th>
                  <th className="text-left px-6 py-3 font-semibold">Scans (month)</th>
                  <th className="text-left px-6 py-3 font-semibold">Scans (total)</th>
                  <th className="text-left px-6 py-3 font-semibold">Feedback</th>
                  <th className="text-left px-6 py-3 font-semibold">Joined</th>
                  <th className="text-left px-6 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rows.map(row => (
                  <tr key={row.clerkId} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{row.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{row.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        row.plan === 'pro'
                          ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                          : 'bg-white/10 text-gray-300 border border-white/10'
                      }`}>
                        {row.plan === 'pro' ? '⚡ Pro' : 'Free'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{row.businesses}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${row.monthlyScans >= row.limit ? 'text-red-400' : row.monthlyScans >= row.limit * 0.8 ? 'text-amber-400' : 'text-gray-300'}`}>
                          {row.monthlyScans}
                        </span>
                        <span className="text-gray-600">/ {row.limit}</span>
                        <div className="w-16 bg-white/10 rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full ${row.monthlyScans >= row.limit ? 'bg-red-500' : row.monthlyScans >= row.limit * 0.8 ? 'bg-amber-400' : 'bg-violet-500'}`}
                            style={{ width: `${Math.min(100, (row.monthlyScans / row.limit) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{row.totalScans}</td>
                    <td className="px-6 py-4 text-gray-300">{row.totalFeedback}</td>
                    <td className="px-6 py-4 text-gray-400 text-xs">{row.joinedAt}</td>
                    <td className="px-6 py-4">
                      <AdminActions clerkId={row.clerkId} currentPlan={row.plan} />
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500">No users yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
