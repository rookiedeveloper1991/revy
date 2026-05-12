'use client'

import { useState } from 'react'

export default function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
      prompt('Copy this link:', url)
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="flex-1 text-xs font-semibold bg-violet-600/80 hover:bg-violet-600 text-white py-2 rounded-lg transition-colors"
    >
      {copied ? '✓ Copied!' : 'Copy link'}
    </button>
  )
}
