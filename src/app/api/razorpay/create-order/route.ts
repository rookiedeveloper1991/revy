import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import Razorpay from 'razorpay'

export const dynamic = 'force-dynamic'

const PRO_PRICE_PAISE = 99900 // ₹999 in paise

export async function POST() {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  })

  const order = await razorpay.orders.create({
    amount: PRO_PRICE_PAISE,
    currency: 'INR',
    notes: { clerkId: userId },
  })

  return NextResponse.json({ orderId: order.id, amount: order.amount, currency: order.currency })
}
