import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import Razorpay from 'razorpay'

export const dynamic = 'force-dynamic'

const PRICES = {
  INR: 99900,  // ₹999 in paise
  USD: 1900,   // $19 in cents
}

export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { currency = 'INR' } = await req.json().catch(() => ({}))
  const amount = PRICES[currency as keyof typeof PRICES] ?? PRICES.INR

  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  })

  const order = await razorpay.orders.create({
    amount,
    currency,
    notes: { clerkId: userId },
  })

  return NextResponse.json({ orderId: order.id, amount: order.amount, currency: order.currency })
}
