export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center text-center px-4">
      <div>
        <div className="text-5xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Review link not found</h1>
        <p className="text-gray-500 text-sm">This link may have expired or been removed.</p>
      </div>
    </div>
  )
}
