'use client'

import { useState } from 'react'

export default function StripeButton() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleCheckout() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/stripe/create-checkout', { method: 'POST' })
      if (!res.ok) throw new Error('Failed to start checkout')
      const { url } = await res.json()
      window.location.href = url
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="w-full py-4 bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-colors"
      >
        {loading ? 'Redirecting to checkout…' : 'Upgrade to Pro — $19/month'}
      </button>
      {error && <p className="text-red-400 text-xs mt-3 text-center">{error}</p>}
    </div>
  )
}
