'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminActions({ clerkId, currentPlan }: { clerkId: string; currentPlan: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function setPlan(plan: 'free' | 'pro') {
    if (!confirm(`Set this user to ${plan.toUpperCase()}?`)) return
    setLoading(true)
    await fetch('/api/admin/set-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clerkId, plan }),
    })
    setLoading(false)
    router.refresh()
  }

  return (
    <div className="flex gap-2">
      {currentPlan === 'free' ? (
        <button
          onClick={() => setPlan('pro')}
          disabled={loading}
          className="text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? '…' : '⚡ Upgrade to Pro'}
        </button>
      ) : (
        <button
          onClick={() => setPlan('free')}
          disabled={loading}
          className="text-xs font-semibold bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? '…' : 'Downgrade'}
        </button>
      )}
    </div>
  )
}
