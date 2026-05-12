import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-sm">
            R
          </div>
          <span className="font-bold text-lg">Revy</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/sign-in" className="text-sm text-gray-400 hover:text-white transition-colors">
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="text-sm font-semibold bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl transition-colors"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold px-4 py-2 rounded-full mb-8">
          ⭐ Turn every happy customer into a 5-star review
        </div>
        <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
          More Google reviews.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
            Less effort.
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Revy sits between your customer and Google. They scan a QR code, pick a rating, and we write the review for them — so they actually post it.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-colors"
          >
            Start for free →
          </Link>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-2xl text-lg transition-colors"
          >
            See how it works
          </a>
        </div>
        <p className="text-xs text-gray-500 mt-5">No credit card required · Takes 2 minutes to set up</p>
      </section>

      {/* Social proof bar */}
      <div className="border-y border-white/10 bg-white/5 py-4">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-center gap-0 text-sm text-gray-400 overflow-x-auto">
          {[
            { icon: '🏪', text: 'Restaurants, salons, clinics & more' },
            { icon: '⚡', text: 'QR code in seconds' },
            { icon: '🔒', text: 'Negative feedback stays private' },
            { icon: '🤖', text: 'AI writes the review' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 px-6 whitespace-nowrap border-r border-white/10 last:border-r-0">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section id="how-it-works" className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black mb-4">How Revy works</h2>
          <p className="text-gray-400 text-lg">Three steps. Thirty seconds. Done.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              icon: '📲',
              title: 'Customer scans your QR code',
              desc: 'Print or display your Revy QR code at checkout, at the table, or on a receipt. One scan is all it takes.',
            },
            {
              step: '2',
              icon: '🤖',
              title: 'AI builds a personalised review',
              desc: 'We ask a quick rating + 3 keywords. Our AI generates 3 natural, human-sounding review options to choose from.',
            },
            {
              step: '3',
              icon: '⭐',
              title: 'Review is posted to Google',
              desc: 'The customer copies their favourite template and we open Google Reviews for them. One tap to post.',
            },
          ].map(item => (
            <div key={item.step} className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="text-4xl mb-4">{item.icon}</div>
              <div className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Step {item.step}</div>
              <h3 className="text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white/5 border-y border-white/10 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Everything you need to grow your reputation</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: '🔒',
                title: 'Negative feedback stays private',
                desc: 'Unhappy customers (1–3★) are routed to a private feedback form — never to Google. Protect your rating automatically.',
              },
              {
                icon: '✍️',
                title: 'AI-written, human-feeling reviews',
                desc: 'Powered by advanced AI trained on real review language. Each template sounds genuine, not generated.',
              },
              {
                icon: '📊',
                title: 'Dashboard with real analytics',
                desc: 'See scans, conversion rate, average rating, and private feedback all in one place.',
              },
              {
                icon: '🏷️',
                title: '16 business types supported',
                desc: 'Restaurant, salon, dental, auto repair, hotel, and more — keywords and prompts tailored to your industry.',
              },
              {
                icon: '📲',
                title: 'QR code in seconds',
                desc: 'Create a business, get a QR code instantly. Print it, share it, embed it anywhere.',
              },
              {
                icon: '🌐',
                title: 'No app download needed',
                desc: "Works entirely in the customer's browser. Nothing to install, nothing to sign up for on their end.",
              },
            ].map(f => (
              <div key={f.title} className="flex gap-4 bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl flex-shrink-0">{f.icon}</div>
                <div>
                  <h3 className="font-bold mb-1">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business types */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-black mb-4">Built for every local business</h2>
        <p className="text-gray-400 mb-10">Industry-specific keywords and AI prompts for each business type.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            '🍕 Restaurant', '☕ Café', '💇 Salon', '✂️ Barbershop', '💆 Spa',
            '🦷 Dental', '🏥 Medical', '🔧 Auto Repair', '❄️ HVAC', '🚿 Plumbing',
            '🧹 Cleaning', '🌿 Landscaping', '💪 Fitness', '🏨 Hotel', '🛍️ Retail',
          ].map(type => (
            <span key={type} className="bg-white/10 border border-white/10 text-sm px-4 py-2 rounded-full">
              {type}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-violet-900/40 to-cyan-900/20 border-y border-white/10 py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-5">Ready to get more reviews?</h2>
          <p className="text-gray-400 text-lg mb-10">
            Set up your first business in under 2 minutes. Free to start — no credit card required.
          </p>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-bold px-10 py-5 rounded-2xl text-xl transition-colors"
          >
            Create your free account →
          </Link>
          <p className="text-xs text-gray-500 mt-5">
            Already have an account?{' '}
            <Link href="/sign-in" className="text-violet-400 hover:text-violet-300">
              Sign in
            </Link>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-xs">
              R
            </div>
            <span>Revy &copy; {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6">
            <Link href="/sign-in" className="hover:text-white transition-colors">Sign in</Link>
            <Link href="/sign-up" className="hover:text-white transition-colors">Sign up</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
