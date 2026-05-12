import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { prisma } from '@/lib/prisma'
import { getBusinessLabel } from '@/lib/keywords'
import { checkScanLimit } from '@/lib/plan'
import QRCodeImage from '@/components/QRCodeImage'
import DeleteBusinessButton from '@/components/DeleteBusinessButton'
import CopyLinkButton from '@/components/CopyLinkButton'

async function getBusinesses(userId: string) {
  return prisma.business.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      sessions: { select: { rating: true, postedAt: true } },
      _count: { select: { feedback: true } },
    },
  })
}

export default async function Dashboard() {
  const { userId } = auth()
  if (!userId) redirect('/sign-in')

  const [businesses, usage] = await Promise.all([
    getBusinesses(userId),
    checkScanLimit(userId),
  ])

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
  const isFree = usage.plan === 'free'
  const usagePct = Math.min(100, Math.round((usage.scansUsed / usage.scansLimit) * 100))
  const nearLimit = usagePct >= 80

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-sm">
            R
          </div>
          <span className="font-bold text-lg">Revy</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/setup"
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            <span className="text-lg leading-none">+</span> Add Business
          </Link>
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-400 mt-1 text-sm">Manage your review funnels and track performance.</p>
          </div>
          {/* Plan + usage badge */}
          <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 min-w-[200px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {isFree ? 'Free Plan' : 'Pro Plan'}
              </span>
              {isFree && (
                <Link href="/upgrade" className="text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors">
                  Upgrade →
                </Link>
              )}
            </div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-2xl font-black text-white">{usage.scansUsed}</span>
              <span className="text-gray-500 text-sm mb-0.5">/ {usage.scansLimit} scans this month</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div
                className={`h-1.5 rounded-full transition-all ${nearLimit ? 'bg-amber-400' : 'bg-violet-500'}`}
                style={{ width: `${usagePct}%` }}
              />
            </div>
            {nearLimit && (
              <p className="text-xs text-amber-400 mt-2">
                {usage.scansUsed >= usage.scansLimit
                  ? 'Limit reached — new scans are paused.'
                  : `${usage.scansLimit - usage.scansUsed} scans left this month.`}
                {isFree && (
                  <Link href="/upgrade" className="ml-1 underline">Upgrade to Pro</Link>
                )}
              </p>
            )}
          </div>
        </div>

        {/* Summary stats */}
        {businesses.length > 0 && (() => {
          const allSessions = businesses.flatMap(b => b.sessions)
          const totalScans = allSessions.length
          const totalPosted = allSessions.filter(s => s.postedAt).length
          const ratingsWithValue = allSessions.filter(s => s.rating !== null)
          const avgRating = ratingsWithValue.length
            ? (ratingsWithValue.reduce((sum, s) => sum + (s.rating ?? 0), 0) / ratingsWithValue.length).toFixed(1)
            : '—'
          const totalNegative = businesses.reduce((sum, b) => sum + b._count.feedback, 0)

          return (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { label: 'Total Scans', value: totalScans, icon: '📲' },
                { label: 'Posted to Google', value: totalPosted, icon: '⭐' },
                { label: 'Avg Rating', value: avgRating, icon: '📊' },
                { label: 'Private Feedback', value: totalNegative, icon: '🔒' },
              ].map(stat => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          )
        })()}

        {/* Empty state */}
        {businesses.length === 0 && (
          <div className="text-center py-24 border-2 border-dashed border-white/10 rounded-3xl">
            <div className="text-5xl mb-4">🏪</div>
            <h2 className="text-xl font-bold mb-2">No businesses yet</h2>
            <p className="text-gray-400 text-sm mb-6">Add your first business to generate a review QR code.</p>
            <Link href="/setup" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              + Add Business
            </Link>
          </div>
        )}

        {/* Business cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {businesses.map(business => {
            const funnelUrl = `${appUrl}/r/${business.slug}`
            const qrDownloadUrl = `/api/qr?url=${encodeURIComponent(funnelUrl)}`
            const sessions = business.sessions
            const scans = sessions.length
            const posted = sessions.filter(s => s.postedAt).length
            const rated = sessions.filter(s => s.rating !== null)
            const avgRating = rated.length
              ? (rated.reduce((sum, s) => sum + (s.rating ?? 0), 0) / rated.length).toFixed(1)
              : null
            const negativeFeedback = business._count.feedback
            const conversionRate = scans > 0 ? Math.round((posted / scans) * 100) : 0

            return (
              <div key={business.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-5">
                {/* Top row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xl font-black flex-shrink-0">
                      {business.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{business.name}</h3>
                      <span className="text-xs bg-white/10 text-gray-300 px-2 py-0.5 rounded-full">
                        {getBusinessLabel(business.type)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/edit/${business.id}`} className="text-gray-500 hover:text-violet-400 transition-colors text-xs font-medium">✏️</Link>
                    <DeleteBusinessButton id={business.id} />
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { val: scans, lbl: 'Scans' },
                    { val: posted, lbl: 'Posted' },
                    { val: avgRating ?? '—', lbl: 'Avg ★' },
                    { val: `${conversionRate}%`, lbl: 'Conv.' },
                  ].map(s => (
                    <div key={s.lbl} className="bg-white/5 rounded-xl py-2 px-1">
                      <div className="text-lg font-black text-white">{s.val}</div>
                      <div className="text-[10px] text-gray-400">{s.lbl}</div>
                    </div>
                  ))}
                </div>

                {/* Private feedback — locked for free users */}
                {negativeFeedback > 0 && (
                  isFree ? (
                    <Link href="/upgrade" className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2 hover:bg-amber-500/20 transition-colors">
                      <span className="text-amber-400 text-sm">🔒</span>
                      <span className="text-xs text-amber-300 font-medium flex-1">
                        {negativeFeedback} private feedback{negativeFeedback > 1 ? 's' : ''} — upgrade to read
                      </span>
                      <span className="text-xs text-amber-400 font-bold">Pro →</span>
                    </Link>
                  ) : (
                    <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
                      <span className="text-amber-400 text-sm">🔒</span>
                      <span className="text-xs text-amber-300 font-medium">
                        {negativeFeedback} private feedback{negativeFeedback > 1 ? 's' : ''} need attention
                      </span>
                    </div>
                  )
                )}

                {/* QR code + actions */}
                <div className="flex items-center gap-4">
                  <div className="bg-white p-2 rounded-xl flex-shrink-0">
                    <QRCodeImage url={funnelUrl} size={80} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 mb-2">Review link</p>
                    <p className="text-xs text-violet-300 font-mono truncate mb-3">{funnelUrl}</p>
                    <div className="flex gap-2">
                      <CopyLinkButton url={funnelUrl} />
                      <a
                        href={funnelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center text-xs font-semibold bg-white/10 hover:bg-white/15 text-white py-2 rounded-lg transition-colors"
                      >
                        Preview →
                      </a>
                    </div>
                    <a
                      href={qrDownloadUrl}
                      download={`${business.slug}-qr.png`}
                      className="mt-2 flex items-center justify-center gap-1.5 w-full text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 py-2 rounded-lg transition-colors"
                    >
                      ⬇ Download QR PNG
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
