import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Stripe from 'stripe'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function UpgradeSuccessPage({
  searchParams,
}: {
  searchParams: { session_id?: string }
}) {
  const { userId } = auth()
  if (!userId) redirect('/sign-in')

  const sessionId = searchParams.session_id
  if (sessionId) {
    // Confirm the session and upgrade — belt-and-suspenders alongside the webhook
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-04-30.basil' })
      const session = await stripe.checkout.sessions.retrieve(sessionId)
      if (session.payment_status === 'paid' || session.status === 'complete') {
        await prisma.user.upsert({
          where: { clerkId: userId },
          create: { clerkId: userId, plan: 'pro' },
          update: { plan: 'pro' },
        })
      }
    } catch {
      // Webhook will handle it if this fails
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">⚡</span>
        </div>
        <h1 className="text-3xl font-black mb-3">You&apos;re on Pro!</h1>
        <p className="text-gray-400 text-sm mb-8">
          Your account has been upgraded. You now have 100 scans/month, full feedback inbox access, and all Pro features unlocked.
        </p>
        <Link
          href="/dashboard"
          className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3 rounded-xl text-sm transition-colors"
        >
          Go to Dashboard →
        </Link>
      </div>
    </div>
  )
}
