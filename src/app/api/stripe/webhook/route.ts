import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-04-30.basil' })

  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const clerkId = session.metadata?.clerkId
    if (clerkId) {
      await prisma.user.upsert({
        where: { clerkId },
        create: { clerkId, plan: 'pro' },
        update: { plan: 'pro' },
      })
    }
  }

  if (event.type === 'customer.subscription.deleted') {
    const subscription = event.data.object as Stripe.Subscription
    // Find user by Stripe customer ID and downgrade
    const customerId = subscription.customer as string
    const customer = await stripe.customers.retrieve(customerId) as Stripe.Customer
    const clerkId = customer.metadata?.clerkId
    if (clerkId) {
      await prisma.user.updateMany({
        where: { clerkId },
        data: { plan: 'free' },
      })
    }
  }

  return NextResponse.json({ received: true })
}
