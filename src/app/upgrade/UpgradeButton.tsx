'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance
  }
}

interface RazorpayOptions {
  key: string
  amount: number | string
  currency: string
  name: string
  description: string
  order_id: string
  prefill?: { name?: string; email?: string }
  theme?: { color?: string }
  handler: (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => void
  modal?: { ondismiss?: () => void }
}

interface RazorpayInstance {
  open(): void
}

interface Props {
  userEmail?: string
  userName?: string
  currency?: 'INR' | 'USD'
}

export default function UpgradeButton({ userEmail, userName, currency = 'INR' }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const priceLabel = currency === 'INR' ? '₹999/month' : '$19/month'

  async function handleUpgrade() {
    setLoading(true)
    setError('')

    try {
      const orderRes = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currency }),
      })
      if (!orderRes.ok) throw new Error('Failed to create order')
      const { orderId, amount, currency: orderCurrency } = await orderRes.json()

      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('Failed to load Razorpay'))
        document.body.appendChild(script)
      })

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount,
        currency: orderCurrency,
        name: 'Revy',
        description: 'Pro Plan — 100 scans/month',
        order_id: orderId,
        prefill: { name: userName, email: userEmail },
        theme: { color: '#7c3aed' },
        handler: async (response) => {
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          })
          if (verifyRes.ok) {
            router.push('/dashboard?upgraded=1')
          } else {
            setError('Payment verification failed. Contact support.')
            setLoading(false)
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      })

      rzp.open()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        onClick={handleUpgrade}
        disabled={loading}
        className="w-full py-4 bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-colors"
      >
        {loading ? 'Opening checkout…' : `Upgrade to Pro — ${priceLabel}`}
      </button>
      {error && <p className="text-red-400 text-xs mt-3 text-center">{error}</p>}
    </div>
  )
}
