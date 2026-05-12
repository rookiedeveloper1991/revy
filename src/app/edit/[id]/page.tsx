'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { BUSINESS_TYPES } from '@/lib/keywords'

export default function EditPage() {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [googleUrl, setGoogleUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/businesses')
      .then(r => r.json())
      .then((businesses: { id: string; name: string; type: string; googleUrl: string }[]) => {
        const b = businesses.find(b => b.id === id)
        if (b) { setName(b.name); setType(b.type); setGoogleUrl(b.googleUrl) }
        setLoading(false)
      })
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    try { new URL(googleUrl) } catch {
      setError('Please enter a valid Google Review URL.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch(`/api/businesses?id=${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), type, googleUrl: googleUrl.trim() }),
      })
      if (!res.ok) throw new Error('Failed to update')
      router.push('/dashboard')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-gray-400 text-sm">Loading…</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm">← Back</Link>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-xs">R</div>
          <span className="font-bold text-sm">Revy</span>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Edit Business</h1>
            <p className="text-gray-400 text-sm">Update your business details or Google Review link.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Business name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                required
              />
            </div>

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

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Google Review URL</label>
              <input
                type="url"
                value={googleUrl}
                onChange={e => setGoogleUrl(e.target.value)}
                placeholder="https://g.page/r/..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-mono"
                required
              />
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

            {error && (
              <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">{error}</p>
            )}

            <div className="flex gap-3">
              <Link href="/dashboard" className="flex-1 py-4 rounded-2xl border border-white/10 text-gray-400 font-semibold text-base text-center hover:border-white/20 transition-colors">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base transition-colors"
              >
                {submitting ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
