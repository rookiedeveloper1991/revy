import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { getKeywords } from '@/lib/keywords'
import { checkScanLimit } from '@/lib/plan'
import ReviewFlow from '@/components/ReviewFlow'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export default async function ReviewPage({ params }: Props) {
  const business = await prisma.business.findUnique({
    where: { slug: params.slug },
  })

  if (!business) notFound()

  // Check if the business owner has remaining scans
  let limitReached = false
  if (business.userId) {
    const { allowed } = await checkScanLimit(business.userId)
    limitReached = !allowed
  }

  if (limitReached) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-2xl font-black mx-auto mb-3 shadow-lg">
              {business.name.charAt(0)}
            </div>
            <h1 className="text-xl font-bold text-gray-900">{business.name}</h1>
          </div>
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
          <p className="text-center text-xs text-gray-400 mt-6">
            Powered by <Link href="/" className="font-semibold text-violet-500">Revy</Link>
          </p>
        </div>
      </div>
    )
  }

  const keywords = getKeywords(business.type)

  return (
    <ReviewFlow
      business={{
        id: business.id,
        name: business.name,
        type: business.type,
        googleUrl: business.googleUrl,
      }}
      keywords={keywords}
    />
  )
}
