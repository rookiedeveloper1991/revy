import Link from 'next/link'
import { auth, clerkClient } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { checkScanLimit } from '@/lib/plan'
import UpgradeButton from './UpgradeButton'

export default async function UpgradePage() {
  const { userId } = auth()
  if (!userId) redirect('/sign-in')

  const usage = await checkScanLimit(userId)
  if (usage.plan === 'pro') redirect('/dashboard')

  const country = headers().get('x-vercel-ip-country') ?? 'IN'
  const isIndia = country === 'IN'

  const clerkUser = await clerkClient.users.getUser(userId).catch(() => null)
  const userEmail = clerkUser?.emailAddresses?.[0]?.emailAddress
  const userName = clerkUser ? `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim() : undefined

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm">
          ← Back to Dashboard
        </Link>
        <div className="flex items-center gap-2 ml-auto">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-xs">R</div>
          <span className="font-bold text-sm">Revy</span>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg">

          {/* Usage warning */}
          {usage.scansUsed >= usage.scansLimit && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl px-5 py-4 mb-8 flex items-start gap-3">
              <span className="text-amber-400 text-lg flex-shrink-0">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-amber-300">Monthly scan limit reached</p>
                <p className="text-xs text-amber-400 mt-0.5">
                  Your review links are paused until next month, or until you upgrade to Pro.
                </p>
              </div>
            </div>
          )}

          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">Upgrade to Pro</p>
            <h1 className="text-4xl font-black mb-3">Unlock the full power of Revy</h1>
            <p className="text-gray-400 text-sm">
              You&apos;ve used <strong className="text-white">{usage.scansUsed} of {usage.scansLimit}</strong> free scans this month.
            </p>
          </div>

          {/* Plan card */}
          <div className="bg-white/5 border-2 border-violet-500 rounded-3xl p-8 mb-8 relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full">Pro Plan</span>
            </div>
            <div className="flex items-end gap-2 mb-6">
              <span className="text-5xl font-black text-white">{isIndia ? '₹999' : '$19'}</span>
              <span className="text-gray-400 mb-1.5">/ month</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                { text: 'Unlimited business locations', highlight: false },
                { text: '100 customer scans / month', highlight: true },
                { text: 'AI reviews in customer\'s language', highlight: false },
                { text: 'Full private feedback inbox', highlight: true },
                { text: 'Full analytics — conversion, avg rating & more', highlight: false },
                { text: 'QR code PNG download', highlight: false },
                { text: 'Priority support', highlight: false },
              ].map(item => (
                <li key={item.text} className="flex items-start gap-3 text-sm">
                  <span className="text-violet-400 font-bold flex-shrink-0 mt-0.5">✓</span>
                  <span className={item.highlight ? 'text-white font-medium' : 'text-gray-300'}>{item.text}</span>
                </li>
              ))}
            </ul>

            {isIndia ? (
              <>
                <UpgradeButton userEmail={userEmail} userName={userName} />
                <p className="text-center text-xs text-gray-500 mt-4">
                  Secured by Razorpay · UPI, Cards, Net Banking & Wallets accepted
                </p>
              </>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                <p className="text-sm font-semibold text-white mb-1">International payments launching soon</p>
                <p className="text-xs text-gray-400 mb-4">
                  We&apos;re setting up card payments for international users. Leave your email and we&apos;ll notify you the moment it&apos;s ready — and give you the first month free.
                </p>
                <a
                  href="mailto:hello@getrevy.co?subject=Revy Pro - International Early Access&body=I'd like to upgrade to Revy Pro. Please notify me when international payments are available."
                  className="block w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-sm transition-colors"
                >
                  Notify me when available →
                </a>
              </div>
            )}
          </div>

          <p className="text-center text-xs text-gray-500">
            Questions? Email us at{' '}
            <a href="mailto:hello@getrevy.co" className="text-violet-400 hover:text-violet-300">hello@getrevy.co</a>
          </p>
        </div>
      </div>
    </div>
  )
}
