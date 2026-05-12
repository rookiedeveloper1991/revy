import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { getKeywords } from '@/lib/keywords'
import ReviewFlow from '@/components/ReviewFlow'

interface Props {
  params: { slug: string }
}

export default async function ReviewPage({ params }: Props) {
  const business = await prisma.business.findUnique({
    where: { slug: params.slug },
  })

  if (!business) notFound()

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
