import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">

      {/* Navbar */}
      <header className="border-b border-zinc-100 sticky top-0 bg-white/95 backdrop-blur-sm z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-xs font-black text-white">R</span>
            </div>
            <span className="font-bold tracking-tight text-zinc-900">Revy</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-500">
            <a href="#how-it-works" className="hover:text-zinc-900 transition-colors">How it works</a>
            <a href="#features" className="hover:text-zinc-900 transition-colors">Features</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/sign-in" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors hidden md:block">
              Sign in
            </Link>
            <Link href="/sign-up" className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
              Get started free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              Review automation for local businesses
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-zinc-900 mb-6">
              More Google<br />reviews,<br />
              <span className="text-indigo-600">less effort.</span>
            </h1>
            <p className="text-zinc-500 text-lg leading-relaxed mb-8 max-w-md">
              Customers scan your QR code, we write the review, they post it to Google. Unhappy customers? Their feedback stays private — only you see it.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/sign-up" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm shadow-sm shadow-indigo-200">
                Start free — no card needed
              </Link>
              <a href="#how-it-works" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors font-medium">
                See how it works →
              </a>
            </div>
            <div className="flex items-center gap-8 mt-10 pt-8 border-t border-zinc-100">
              {[
                { val: '2 min', label: 'to set up' },
                { val: '0', label: 'app downloads' },
                { val: '3×', label: 'more reviews posted' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-black text-zinc-900">{s.val}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-[260px]">
              {/* Shadow/glow */}
              <div className="absolute -inset-4 bg-indigo-100 rounded-[3rem] blur-2xl opacity-60 -z-10" />
              {/* Frame */}
              <div className="bg-zinc-800 rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-zinc-50 rounded-[2rem] overflow-hidden pb-6">
                  {/* Status bar */}
                  <div className="flex justify-between items-center px-5 pt-4 pb-2 bg-white">
                    <span className="text-[10px] text-zinc-400 font-medium">9:41</span>
                    <div className="w-10 h-1 bg-zinc-200 rounded-full" />
                    <div className="flex gap-0.5">
                      <div className="w-3 h-1.5 bg-zinc-300 rounded-sm" />
                      <div className="w-3 h-1.5 bg-zinc-300 rounded-sm" />
                    </div>
                  </div>
                  {/* App content */}
                  <div className="bg-white px-5 pt-5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-xs text-white mb-3">R</div>
                    <p className="text-[10px] text-zinc-400 mb-0.5">Mario&apos;s Pizzeria</p>
                    <h3 className="font-bold text-sm text-zinc-900 mb-5">How was your experience?</h3>
                    {/* Stars */}
                    <div className="flex gap-2 mb-5">
                      {[1,2,3,4,5].map(s => (
                        <div
                          key={s}
                          className={`flex-1 aspect-square rounded-xl flex items-center justify-center text-base font-bold
                            ${s <= 4 ? 'bg-indigo-600 text-white' : 'bg-zinc-100 text-zinc-300'}`}
                        >
                          ★
                        </div>
                      ))}
                    </div>
                    <div className="bg-indigo-600 rounded-xl py-2.5 text-center text-xs font-semibold text-white mb-3">
                      Continue →
                    </div>
                    {/* Keywords */}
                    <div className="grid grid-cols-2 gap-1.5 pb-1">
                      {['Great food', 'Fast service', 'Cozy vibe', 'Good value'].map(kw => (
                        <div key={kw} className="bg-zinc-100 rounded-lg py-1.5 text-center text-[10px] text-zinc-500 font-medium">{kw}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by bar */}
      <div className="bg-zinc-50 border-y border-zinc-100 py-5">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs text-zinc-400 font-medium uppercase tracking-wider">
          {['Restaurants', 'Salons', 'Dental Clinics', 'Auto Repair', 'Hotels', 'Spas', 'Fitness Studios'].map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3">How it works</p>
          <h2 className="font-display text-4xl font-black tracking-tight text-zinc-900 mb-4">
            30 seconds for your customer.<br />Lifetime value for your business.
          </h2>
          <p className="text-zinc-500 max-w-lg mx-auto text-sm leading-relaxed">
            Most customers want to leave a review but give up because it&apos;s too much effort. Revy makes it effortless.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              n: '01',
              title: 'Scan the QR code',
              desc: 'Your customer scans a QR code at checkout, on a receipt, or on your counter. No app needed — it opens instantly in their browser.',
            },
            {
              n: '02',
              title: 'AI writes the review',
              desc: 'They pick a star rating and a few keywords. Our AI generates 3 genuine, human-sounding review templates in seconds.',
            },
            {
              n: '03',
              title: 'Posted to Google',
              desc: 'They copy their favourite template, we open Google Reviews, they paste and post. Done — in under 30 seconds.',
            },
          ].map((step) => (
            <div key={step.n} className="relative">
              <div className="font-display text-5xl font-black text-zinc-100 mb-4 select-none">{step.n}</div>
              <h3 className="font-bold text-zinc-900 text-base mb-2">{step.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-zinc-50 border-y border-zinc-100 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3">Features</p>
            <h2 className="font-display text-4xl font-black tracking-tight text-zinc-900">
              Everything you need.<br />Nothing you don&apos;t.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Private negative feedback',
                desc: 'Unhappy customers (1–3★) are redirected to a private form. Their feedback never reaches Google — only you see it.',
              },
              {
                title: 'AI-written reviews',
                desc: 'Three templates per session, tailored to your business type, their rating, and the keywords they picked. Natural language every time.',
              },
              {
                title: 'Real-time dashboard',
                desc: 'Track scans, conversion rate, average rating, and private feedback. Know exactly how your reputation is performing.',
              },
              {
                title: 'Instant QR code',
                desc: 'Create a business, download a print-ready 600px PNG QR code immediately. No design tool, no waiting.',
              },
              {
                title: '16 business categories',
                desc: 'Industry-specific keywords and AI prompts for restaurants, salons, dental clinics, auto shops, hotels, and more.',
              },
              {
                title: 'Works on any phone',
                desc: 'The entire flow runs in the customer\'s browser. No app to download, no account to create on their end.',
              },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm">
                <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center mb-4">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                </div>
                <h3 className="font-semibold text-zinc-900 text-sm mb-2">{f.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business types */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-start gap-10">
          <div className="flex-shrink-0 md:w-52">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-2">Works for</p>
            <h2 className="font-display text-2xl font-black tracking-tight text-zinc-900 mb-3">16 business categories</h2>
            <p className="text-sm text-zinc-500 leading-relaxed">Each with tailored keywords and AI prompts.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'Restaurant','Café','Hair Salon','Barbershop','Spa & Massage',
              'Dental Clinic','Medical Practice','Auto Repair','HVAC','Plumbing',
              'Cleaning Service','Landscaping','Fitness Studio','Hotel','Retail Store','Other',
            ].map(type => (
              <span key={type} className="text-sm text-zinc-600 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg font-medium">
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white mb-5">
            Your next 10 Google reviews<br />start here.
          </h2>
          <p className="text-indigo-200 mb-10 text-sm leading-relaxed max-w-sm mx-auto">
            Free to get started. Set up your first business and have a QR code ready in under 2 minutes.
          </p>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 bg-white hover:bg-zinc-50 text-indigo-700 font-bold px-8 py-4 rounded-xl text-sm transition-colors shadow-lg shadow-indigo-800/30"
          >
            Create your free account →
          </Link>
          <p className="text-xs text-indigo-300 mt-5">
            Already have an account?{' '}
            <Link href="/sign-in" className="text-white hover:underline">Sign in</Link>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
              <span className="text-[10px] font-black text-white">R</span>
            </div>
            <span className="text-sm text-zinc-400">Revy &copy; {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6 text-sm text-zinc-400">
            <Link href="/sign-in" className="hover:text-zinc-900 transition-colors">Sign in</Link>
            <Link href="/sign-up" className="hover:text-zinc-900 transition-colors">Sign up</Link>
            <Link href="/dashboard" className="hover:text-zinc-900 transition-colors">Dashboard</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
