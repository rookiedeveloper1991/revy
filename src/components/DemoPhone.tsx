'use client'

import { useEffect, useState } from 'react'

type Step = 'rating' | 'keywords' | 'generating' | 'template' | 'success'

const STEPS: Step[] = ['rating', 'keywords', 'generating', 'template', 'success']

const DURATIONS: Record<Step, number> = {
  rating: 2600,
  keywords: 3000,
  generating: 2200,
  template: 3400,
  success: 2000,
}

const KEYWORDS = ['Great food', 'Fast service', 'Cozy vibe', 'Friendly staff', 'Good value']
const KW_SELECT_ORDER = [0, 2, 4]

const REVIEW_MEDIUM = "Came in on a busy Friday and was genuinely impressed. The food came out fast and tasted great — especially the pasta. Staff were friendly and made us feel right at home."
const REVIEW_SHORT = "Honestly one of the better pizza spots I've tried. Fast, friendly, and the food delivered."

export default function DemoPhone() {
  const [step, setStep] = useState<Step>('rating')
  const [visible, setVisible] = useState(true)
  const [stars, setStars] = useState(0)
  const [selectedKw, setSelectedKw] = useState<number[]>([])
  const [dots, setDots] = useState('.')

  // Auto-advance steps with a fade transition
  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(() => {
        const idx = STEPS.indexOf(step)
        setStep(STEPS[(idx + 1) % STEPS.length])
        setVisible(true)
      }, 250)
    }, DURATIONS[step])
    return () => clearTimeout(t)
  }, [step])

  // Animate stars filling in
  useEffect(() => {
    if (step !== 'rating') return
    setStars(0)
    let i = 0
    const t = setInterval(() => {
      i++
      setStars(i)
      if (i >= 4) clearInterval(t)
    }, 380)
    return () => clearInterval(t)
  }, [step])

  // Animate keywords being selected
  useEffect(() => {
    if (step !== 'keywords') return
    setSelectedKw([])
    KW_SELECT_ORDER.forEach((kwIdx, i) => {
      setTimeout(() => setSelectedKw(prev => [...prev, kwIdx]), 500 + i * 600)
    })
  }, [step])

  // Animate loading dots
  useEffect(() => {
    if (step !== 'generating') return
    let n = 1
    const t = setInterval(() => {
      setDots('.'.repeat(n))
      n = n >= 3 ? 1 : n + 1
    }, 400)
    return () => clearInterval(t)
  }, [step])

  return (
    <div className="relative w-[260px] mx-auto select-none">
      {/* Glow */}
      <div className="absolute -inset-6 bg-indigo-100 rounded-[3rem] blur-3xl opacity-60 -z-10" />
      {/* Phone frame */}
      <div className="bg-zinc-800 rounded-[2.5rem] p-3 shadow-2xl">
        <div className="bg-white rounded-[2rem] overflow-hidden" style={{ minHeight: 460 }}>
          {/* Status bar */}
          <div className="flex justify-between items-center px-5 pt-4 pb-2">
            <span className="text-[10px] text-zinc-400 font-medium">9:41</span>
            <div className="w-10 h-1 bg-zinc-200 rounded-full" />
            <div className="flex gap-0.5">
              <div className="w-3 h-1.5 bg-zinc-300 rounded-sm" />
              <div className="w-3 h-1.5 bg-zinc-300 rounded-sm" />
            </div>
          </div>

          {/* App content */}
          <div
            className="px-5 pb-6 pt-2"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.25s ease, transform 0.25s ease',
            }}
          >
            {/* Business header */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-xs text-white flex-shrink-0">M</div>
              <div>
                <p className="text-xs font-bold text-zinc-900 leading-tight">Mario&apos;s Pizzeria</p>
                <p className="text-[9px] text-zinc-400">Powered by Revy</p>
              </div>
            </div>

            {/* ── RATING ── */}
            {step === 'rating' && (
              <div>
                <h3 className="font-bold text-sm text-zinc-900 mb-1">How was your visit?</h3>
                <p className="text-[10px] text-zinc-400 mb-5">Tap a star to rate your experience</p>
                <div className="flex gap-1.5 mb-3">
                  {[1,2,3,4,5].map(s => (
                    <div
                      key={s}
                      className="flex-1 aspect-square rounded-xl flex items-center justify-center text-lg"
                      style={{
                        backgroundColor: s <= stars ? '#4f46e5' : '#f4f4f5',
                        color: s <= stars ? 'white' : '#d4d4d8',
                        transform: s === stars ? 'scale(1.18)' : 'scale(1)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      ★
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-center text-zinc-400 h-4">
                  {stars >= 4 ? '😊 Good — almost done!' : ''}
                </p>
                {stars === 4 && (
                  <div
                    className="mt-4 bg-indigo-600 rounded-xl py-2.5 text-center text-[11px] font-semibold text-white"
                    style={{ animation: 'fadeIn 0.3s ease' }}
                  >
                    Continue →
                  </div>
                )}
              </div>
            )}

            {/* ── KEYWORDS ── */}
            {step === 'keywords' && (
              <div>
                <h3 className="font-bold text-sm text-zinc-900 mb-1">What stood out?</h3>
                <p className="text-[10px] text-zinc-400 mb-4">Pick what made it great</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {KEYWORDS.map((kw, i) => {
                    const active = selectedKw.includes(i)
                    return (
                      <div
                        key={kw}
                        className="px-3 py-1.5 rounded-full text-[10px] font-medium"
                        style={{
                          backgroundColor: active ? '#4f46e5' : '#f4f4f5',
                          color: active ? 'white' : '#71717a',
                          transform: active ? 'scale(1.05)' : 'scale(1)',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        {active ? '✓ ' : ''}{kw}
                      </div>
                    )
                  })}
                </div>
                <p className="text-[10px] text-zinc-400 text-center">{selectedKw.length}/5 selected</p>
                {selectedKw.length === 3 && (
                  <div className="mt-3 bg-indigo-600 rounded-xl py-2.5 text-center text-[11px] font-semibold text-white">
                    Build my review →
                  </div>
                )}
              </div>
            )}

            {/* ── GENERATING ── */}
            {step === 'generating' && (
              <div className="flex flex-col items-center justify-center py-10">
                <div className="w-10 h-10 rounded-full border-[3px] border-indigo-600 border-t-transparent animate-spin mb-5" />
                <p className="text-sm font-semibold text-zinc-900">Writing your review{dots}</p>
                <p className="text-[10px] text-zinc-400 mt-1.5">AI is crafting 3 templates</p>
              </div>
            )}

            {/* ── TEMPLATE ── */}
            {step === 'template' && (
              <div>
                <h3 className="font-bold text-sm text-zinc-900 mb-3">Pick your review</h3>
                {/* Selected card */}
                <div className="border-2 border-indigo-600 bg-indigo-50 rounded-xl p-3 mb-2">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-3 h-3 rounded-full border-2 border-indigo-600 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    </div>
                    <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-wide">Balanced</span>
                  </div>
                  <p className="text-[10px] text-zinc-700 leading-relaxed">{REVIEW_MEDIUM}</p>
                </div>
                {/* Unselected card */}
                <div className="border border-zinc-200 rounded-xl p-3 opacity-60">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wide">Quick & Punchy</span>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{REVIEW_SHORT}</p>
                </div>
                <div className="mt-3 bg-indigo-600 rounded-xl py-2.5 text-center text-[11px] font-semibold text-white">
                  Copy & Open Google Reviews
                </div>
              </div>
            )}

            {/* ── SUCCESS ── */}
            {step === 'success' && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm font-bold text-zinc-900 mb-1">Review copied!</p>
                <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                  Google Reviews is open.<br />Paste and hit Post — done!
                </p>
                <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-2">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-indigo-600 flex-shrink-0">
                    <path d="M12 11h8.533c.044.385.067.78.067 1.184 0 5.457-3.658 9.816-9.6 9.816-5.523 0-10-4.477-10-10s4.477-10 10-10c2.7 0 4.96 1.01 6.69 2.67l-2.73 2.73C13.7 6.63 12.88 6.4 12 6.4a5.6 5.6 0 100 11.2 4.88 4.88 0 004.68-3.6H12v-3z" />
                  </svg>
                  <span className="text-[10px] font-semibold text-indigo-600">Opening Google Reviews…</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Step indicator dots */}
      <div className="flex justify-center gap-1.5 mt-4">
        {STEPS.map(s => (
          <div
            key={s}
            className="rounded-full transition-all duration-300"
            style={{
              width: s === step ? 20 : 6,
              height: 6,
              backgroundColor: s === step ? '#4f46e5' : '#e4e4e7',
            }}
          />
        ))}
      </div>
    </div>
  )
}
