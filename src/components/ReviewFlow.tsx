'use client'

import { useState, useEffect } from 'react'

type Step = 'rating' | 'keywords' | 'templates' | 'ready' | 'feedback' | 'feedback_done' | 'done' | 'limit_reached'

interface ReviewTemplates {
  short: string
  medium: string
  detailed: string
}

interface Props {
  business: {
    id: string
    name: string
    type: string
    googleUrl: string
  }
  keywords: string[]
}

const TEMPLATE_LABELS: Record<string, { label: string; desc: string }> = {
  short:    { label: 'Quick & Punchy', desc: '1–2 sentences' },
  medium:   { label: 'Balanced',       desc: '3–4 sentences' },
  detailed: { label: 'Full Story',     desc: '5–6 sentences' },
}

export default function ReviewFlow({ business, keywords }: Props) {
  const [step, setStep] = useState<Step>('rating')
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([])
  const [templates, setTemplates] = useState<ReviewTemplates | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<keyof ReviewTemplates | null>(null)
  const [editedText, setEditedText] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [language, setLanguage] = useState('en')
  // Private feedback form
  const [fbMessage, setFbMessage] = useState('')
  const [fbName, setFbName] = useState('')
  const [fbEmail, setFbEmail] = useState('')
  const [fbSubmitting, setFbSubmitting] = useState(false)

  useEffect(() => {
    // Detect browser language for AI review generation
    if (typeof navigator !== 'undefined') {
      setLanguage(navigator.language || 'en')
    }

    // Start a tracking session
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessId: business.id }),
    })
      .then(async r => {
        const d = await r.json() as { sessionId?: string; error?: string }
        if (r.status === 429 && d.error === 'limit_reached') {
          setStep('limit_reached' as Step)
        } else if (d.sessionId) {
          setSessionId(d.sessionId)
        }
      })
      .catch(() => null)
  }, [business.id])

  function handleRating(val: number) {
    setRating(val)
    setTimeout(() => {
      if (val >= 4) setStep('keywords')
      else setStep('feedback')
    }, 350)
  }

  function toggleKeyword(kw: string) {
    setSelectedKeywords(prev =>
      prev.includes(kw) ? prev.filter(k => k !== kw) : prev.length < 5 ? [...prev, kw] : prev
    )
  }

  async function handleGenerateTemplates() {
    if (!selectedKeywords.length || !sessionId) return
    setIsLoading(true)
    try {
      const res = await fetch('/api/generate-templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          businessId: business.id,
          rating,
          keywords: selectedKeywords,
          language,
        }),
      })
      const data = await res.json() as { templates: ReviewTemplates; error?: string }
      if (!res.ok) throw new Error(data.error ?? 'Unknown error')
      setTemplates(data.templates)
      setStep('templates')
    } catch (err) {
      alert(`Error: ${err instanceof Error ? err.message : 'Something went wrong. Please try again.'}`)
    } finally {
      setIsLoading(false)
    }
  }

  function pickTemplate(key: keyof ReviewTemplates) {
    setSelectedTemplate(key)
    setEditedText(templates![key])
    setIsEditing(false)
  }

  async function handlePostToGoogle() {
    const text = editedText || (templates && selectedTemplate ? templates[selectedTemplate] : '')
    if (!text) return

    // Copy to clipboard
    try { await navigator.clipboard.writeText(text) } catch { /* fallback: user can copy manually */ }
    setCopied(true)

    // Track that user posted
    if (sessionId && selectedTemplate) {
      fetch('/api/track', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, templateUsed: selectedTemplate }),
      }).catch(() => null)
    }

    // Open Google review in new tab
    window.open(business.googleUrl, '_blank')
    setStep('done')
  }

  async function handleFeedbackSubmit() {
    if (!fbMessage.trim()) return
    setFbSubmitting(true)
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessId: business.id,
          rating,
          message: fbMessage,
          contactName: fbName || undefined,
          contactEmail: fbEmail || undefined,
        }),
      })
      setStep('feedback_done')
    } catch {
      alert('Could not submit feedback. Please try again.')
    } finally {
      setFbSubmitting(false)
    }
  }

  const displayRating = hoverRating || rating

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Business header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-2xl font-black mx-auto mb-3 shadow-lg">
            {business.name.charAt(0)}
          </div>
          <h1 className="text-xl font-bold text-gray-900">{business.name}</h1>
        </div>

        {/* ── STEP: RATING ── */}
        {step === 'rating' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">How was your visit?</h2>
            <p className="text-gray-500 mb-8 text-sm">Tap a star to rate your experience</p>
            <div className="flex justify-center gap-3 mb-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform active:scale-90 focus:outline-none"
                  style={{ fontSize: 52 }}
                  aria-label={`${star} star`}
                >
                  <span className={`transition-colors duration-150 ${star <= displayRating ? 'text-amber-400' : 'text-gray-200'}`}>
                    ★
                  </span>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-4">
              {displayRating === 1 && 'Poor'}
              {displayRating === 2 && 'Fair'}
              {displayRating === 3 && 'Average'}
              {displayRating === 4 && 'Good'}
              {displayRating === 5 && 'Excellent!'}
              {displayRating === 0 && ' '}
            </p>
          </div>
        )}

        {/* ── STEP: KEYWORDS (4-5 stars) ── */}
        {step === 'keywords' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-6">
              <div className="text-3xl mb-2">{'★'.repeat(rating)}</div>
              <h2 className="text-xl font-bold text-gray-900">What stood out?</h2>
              <p className="text-gray-500 text-sm mt-1">Pick up to 5 things that made it great</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {keywords.map(kw => {
                const selected = selectedKeywords.includes(kw)
                return (
                  <button
                    key={kw}
                    onClick={() => toggleKeyword(kw)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                      selected
                        ? 'bg-violet-600 border-violet-600 text-white shadow-sm'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-violet-300 hover:text-violet-700'
                    }`}
                  >
                    {selected && <span className="mr-1">✓</span>}{kw}
                  </button>
                )
              })}
            </div>
            <p className="text-center text-xs text-gray-400 mb-4">
              {selectedKeywords.length}/5 selected
            </p>
            <button
              onClick={handleGenerateTemplates}
              disabled={!selectedKeywords.length || isLoading}
              className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold text-base disabled:opacity-40 disabled:cursor-not-allowed hover:bg-violet-700 active:scale-[.98] transition-all shadow-md shadow-violet-100"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Writing your review…
                </span>
              ) : (
                'Build my review →'
              )}
            </button>
          </div>
        )}

        {/* ── STEP: TEMPLATES ── */}
        {step === 'templates' && templates && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <div className="text-center mb-5">
              <h2 className="text-xl font-bold text-gray-900">Pick your review</h2>
              <p className="text-gray-500 text-sm mt-1">You can edit it before posting</p>
            </div>
            <div className="space-y-3 mb-5">
              {(Object.keys(TEMPLATE_LABELS) as (keyof ReviewTemplates)[]).map(key => {
                const { label, desc } = TEMPLATE_LABELS[key]
                const selected = selectedTemplate === key
                return (
                  <button
                    key={key}
                    onClick={() => pickTemplate(key)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                      selected ? 'border-violet-600 bg-violet-50' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selected ? 'border-violet-600' : 'border-gray-300'}`}>
                        {selected && <span className="w-2 h-2 rounded-full bg-violet-600 block" />}
                      </span>
                      <span className="text-xs font-bold text-violet-600 uppercase tracking-wide">{label}</span>
                      <span className="text-xs text-gray-400 ml-auto">{desc}</span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{templates[key]}</p>
                  </button>
                )
              })}
            </div>

            {selectedTemplate && (
              <>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Your review</p>
                  <button onClick={() => setIsEditing(!isEditing)} className="text-xs text-violet-600 font-semibold">
                    {isEditing ? 'Done editing' : '✏️ Edit'}
                  </button>
                </div>
                {isEditing ? (
                  <textarea
                    value={editedText}
                    onChange={e => setEditedText(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-3 text-sm text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 mb-4"
                    rows={5}
                  />
                ) : (
                  <p className="text-sm text-gray-700 bg-gray-50 rounded-xl p-4 mb-4 leading-relaxed">
                    {editedText}
                  </p>
                )}
              </>
            )}

            <button
              onClick={() => selectedTemplate && setStep('ready')}
              disabled={!selectedTemplate}
              className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold text-base disabled:opacity-40 disabled:cursor-not-allowed hover:bg-violet-700 active:scale-[.98] transition-all shadow-md shadow-violet-100"
            >
              Continue →
            </button>
          </div>
        )}

        {/* ── STEP: READY TO POST ── */}
        {step === 'ready' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">📋</div>
              <h2 className="text-xl font-bold text-gray-900">Almost there!</h2>
              <p className="text-gray-500 text-sm mt-1">Here's how to post your review in 3 steps</p>
            </div>

            <div className="bg-violet-50 border border-violet-100 rounded-2xl p-4 mb-6 space-y-4">
              {[
                { step: '1', title: 'Tap the button below', desc: 'Your review is copied to clipboard and Google opens in a new tab.' },
                { step: '2', title: 'Paste your review', desc: <>Tap the review box on Google and press <kbd className="bg-white border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono text-gray-700">⌘V</kbd> or long-press → Paste.</> },
                { step: '3', title: 'Tap the stars & hit Post', desc: 'Select your star rating and submit. Done! 🎉' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {step}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handlePostToGoogle}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-700 text-white font-bold text-base hover:from-violet-700 hover:to-violet-800 active:scale-[.98] transition-all shadow-md shadow-violet-100 flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M12 11h8.533c.044.385.067.78.067 1.184 0 5.457-3.658 9.816-9.6 9.816-5.523 0-10-4.477-10-10s4.477-10 10-10c2.7 0 4.96 1.01 6.69 2.67l-2.73 2.73C13.7 6.63 12.88 6.4 12 6.4a5.6 5.6 0 100 11.2 4.88 4.88 0 004.68-3.6H12v-3z" />
              </svg>
              Copy & Open Google Reviews
            </button>

            <button onClick={() => setStep('templates')} className="w-full mt-3 py-3 text-xs text-gray-400 hover:text-gray-600 transition-colors">
              ← Back to templates
            </button>
          </div>
        )}

        {/* ── STEP: PRIVATE FEEDBACK (1-3 stars) ── */}
        {step === 'feedback' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">😔</div>
              <h2 className="text-xl font-bold text-gray-900">We're sorry to hear that</h2>
              <p className="text-gray-500 text-sm mt-2">Your feedback goes directly to the owner — not public. Help us make it right.</p>
            </div>
            <textarea
              value={fbMessage}
              onChange={e => setFbMessage(e.target.value)}
              placeholder="What could we have done better?"
              className="w-full rounded-xl border border-gray-200 p-4 text-sm text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 mb-4"
              rows={4}
            />
            <input
              type="text"
              value={fbName}
              onChange={e => setFbName(e.target.value)}
              placeholder="Your name (optional)"
              className="w-full rounded-xl border border-gray-200 p-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-400 mb-3"
            />
            <input
              type="email"
              value={fbEmail}
              onChange={e => setFbEmail(e.target.value)}
              placeholder="Email for follow-up (optional)"
              className="w-full rounded-xl border border-gray-200 p-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-400 mb-5"
            />
            <button
              onClick={handleFeedbackSubmit}
              disabled={!fbMessage.trim() || fbSubmitting}
              className="w-full py-4 rounded-2xl bg-gray-900 text-white font-bold text-base disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-800 active:scale-[.98] transition-all"
            >
              {fbSubmitting ? 'Sending…' : 'Send feedback'}
            </button>
          </div>
        )}

        {/* ── STEP: FEEDBACK DONE ── */}
        {step === 'feedback_done' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-5xl mb-4">🙏</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your feedback has been sent directly to the owner.<br />
              We take every comment seriously and will be in touch if you left contact details.
            </p>
          </div>
        )}

        {/* ── STEP: DONE (posted to Google) ── */}
        {step === 'done' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Review copied!</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Google Reviews is open in the other tab.<br />
              Just paste and hit Post — you're done!
            </p>
            <button
              onClick={() => window.open(business.googleUrl, '_blank')}
              className="w-full py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-all"
            >
              Reopen Google Reviews →
            </button>
          </div>
        )}

        {/* ── STEP: LIMIT REACHED ── */}
        {step === 'limit_reached' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Review link paused</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              This business has reached its monthly review limit.<br />Please check back next month.
            </p>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Powered by <span className="font-semibold text-violet-500">Revy</span>
        </p>
      </div>
    </div>
  )
}
