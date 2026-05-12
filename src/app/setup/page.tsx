'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { BUSINESS_TYPES } from '@/lib/keywords'

export default function SetupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [googleUrl, setGoogleUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !type || !googleUrl.trim()) {
      setError('Please fill in all fields.')
      return
    }

    // Basic URL validation
    try { new URL(googleUrl) } catch {
      setError('Please enter a valid Google Review URL.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), type, googleUrl: googleUrl.trim() }),
      })
      if (!res.ok) throw new Error('Failed to create')
      router.push('/dashboard')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm">
          ← Back
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-xs">R</div>
          <span className="font-bold text-sm">Revy</span>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Add a Business</h1>
            <p className="text-gray-400 text-sm">We'll generate a QR code and review funnel instantly.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5">
            {/* Business name */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Business name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Peak Roofing Co."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                required
              />
            </div>

            {/* Business type */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Business type</label>
              <select
                value={type}
                onChange={e => setType(e.target.value)}
                className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm appearance-none cursor-pointer"
                required
              >
                <option value="" disabled>Select a type…</option>
                {BUSINESS_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            {/* Google review URL */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Google Review URL
              </label>
              <input
                type="url"
                value={googleUrl}
                onChange={e => setGoogleUrl(e.target.value)}
                placeholder="https://g.page/r/..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-mono"
                required
              />
              {/* How to get the right link */}
              <div className="mt-3 bg-white/5 border border-white/10 rounded-xl p-3 space-y-1.5">
                <p className="text-xs font-semibold text-violet-400">✅ Get the best link (opens review form directly)</p>
                <ol className="text-xs text-gray-400 space-y-1 list-decimal list-inside">
                  <li>Go to <span className="text-gray-200 font-medium">business.google.com</span></li>
                  <li>Sign in with the business owner account</li>
                  <li>Click <span className="text-gray-200 font-medium">"Get more reviews"</span></li>
                  <li>Copy the short link — looks like <span className="font-mono text-violet-300">g.page/r/…/review</span></li>
                </ol>
              </div>
            </div>

            {/* Keyword preview */}
            {type && (
              <KeywordPreview businessType={type} />
            )}

            {error && (
              <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base transition-colors"
            >
              {submitting ? 'Creating…' : 'Create review funnel →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

function KeywordPreview({ businessType }: { businessType: string }) {
  // Import inline to keep this a client component
  const keywordMap: Record<string, string[]> = {
    restaurant: ['amazing food', 'friendly service', 'cozy atmosphere', 'great value'],
    cafe: ['great coffee', 'cozy vibe', 'friendly staff', 'fast service'],
    salon: ['great haircut', 'color came out perfect', 'professional staff', 'on time'],
    barbershop: ['clean fade', 'precise cut', 'great atmosphere', 'friendly barber'],
    spa: ['so relaxing', 'skilled therapist', 'peaceful environment', 'left feeling refreshed'],
    dental: ['painless experience', 'gentle and caring', 'professional team', 'clean office'],
    medical: ['attentive doctor', 'explained everything', 'short wait time', 'friendly staff'],
    auto_repair: ['honest diagnosis', 'fair pricing', 'fast turnaround', 'quality work'],
    hvac: ['quick response', 'fair pricing', 'fixed it right', 'on time'],
    plumbing: ['fast response', 'fixed it right the first time', 'fair pricing', 'professional'],
    cleaning: ['thorough job', 'reliable team', 'fair pricing', 'attention to detail'],
    landscaping: ['transformed our yard', 'professional crew', 'fair pricing', 'quality results'],
    fitness: ['great coaches', 'clean facility', 'motivating atmosphere', 'great equipment'],
    hotel: ['spotless rooms', 'friendly front desk', 'great location', 'comfortable beds'],
    retail: ['helpful staff', 'great selection', 'fair prices', 'quality products'],
    pub_brewery: ['great craft beers', 'lively atmosphere', 'cracking live music', 'friendly bartenders'],
    other: ['great service', 'professional team', 'fair pricing', 'friendly staff'],
  }

  const preview = (keywordMap[businessType] ?? keywordMap.other).slice(0, 4)

  return (
    <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-4">
      <p className="text-xs font-semibold text-violet-300 mb-2">✨ Keywords your customers will see</p>
      <div className="flex flex-wrap gap-2">
        {preview.map(kw => (
          <span key={kw} className="text-xs bg-white/10 text-gray-300 px-3 py-1 rounded-full">{kw}</span>
        ))}
        <span className="text-xs text-gray-500 px-3 py-1">+ more…</span>
      </div>
    </div>
  )
}
