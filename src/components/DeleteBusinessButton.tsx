'use client'

import { useRouter } from 'next/navigation'

export default function DeleteBusinessButton({ id }: { id: string }) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('Delete this business and all its data? This cannot be undone.')) return
    await fetch(`/api/businesses?id=${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      className="text-gray-500 hover:text-red-400 transition-colors text-xs font-medium flex-shrink-0"
      title="Delete business"
    >
      ✕
    </button>
  )
}
