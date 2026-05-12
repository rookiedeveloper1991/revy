import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">

      {/* Navbar */}
      <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
            <span className="text-xs font-black">R</span>
          </div>
          <span className="font-semibold tracking-tight">Revy</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/sign-in" className="text-sm text-zinc-400 hover:text-white transition-colors hidden md:block">
            Sign in
          </Link>
          <Link href="/sign-up" className="text-sm font-semibold bg-white text-zinc-950 hover:bg-zinc-100 px-4 py-2 rounded-lg transition-colors">
            Get started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-5">Review Automation</p>
          <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight mb-6">
            Turn happy<br />customers into<br /><span className="text-violet-400">5-star reviews.</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-md">
            Revy sits between your customer and Google. They scan a QR code, we write the review — they just post it.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sign-up" className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm">
              Start free →
            </Link>
            <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">
              See how it works ↓
            </a>
          </div>
          <div className="flex items-center gap-8 mt-10 pt-10 border-t border-white/[0.06]">
            {[
              { val: '2 min', label: 'Setup time' },
              { val: '0', label: 'App downloads needed' },
              { val: '100%', label: 'Negative feedback private' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-black text-white">{s.val}</div>
                <div className="text-xs text-zinc-500 mt-0.5 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Phone mockup */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-[260px]">
            <div className="bg-zinc-900 border border-white/10 rounded-[2.5rem] p-2.5 shadow-2xl shadow-violet-950/40">
              <div className="bg-zinc-950 rounded-[2rem] overflow-hidden pb-6">
                <div className="flex justify-between items-center px-5 pt-4 pb-2">
                  <span className="text-[10px] text-zinc-500 font-medium">9:41</span>
                  <div className="w-10 h-1 bg-zinc-800 rounded-full" />
                  <div className="flex gap-0.5">
                    <div className="w-3 h-1.5 bg-zinc-700 rounded-sm" />
                    <div className="w-3 h-1.5 bg-zinc-700 rounded-sm" />
                  </div>
                </div>
                <div className="px-5 pt-4">
                  <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center font-black text-xs mb-3">R</div>
                  <p className="text-[10px] text-zinc-500 mb-0.5">Mario&apos;s Pizzeria</p>
                  <h3 className="font-bold text-sm text-white mb-5">How was your experience today?</h3>
                  <div className="flex gap-2 mb-5">
                    {[1,2,3,4,5].map(s => (
                      <div
                        key={s}
                        className={`flex-1 aspect-square rounded-xl flex items-center justify-center text-base font-bold
                          ${s === 5 ? 'bg-violet-600 text-white' : 'bg-zinc-800 text-zinc-500'}`}
                      >
                        ★
                      </div>
                    ))}
                  </div>
                  <div className="bg-violet-600 rounded-xl py-2.5 text-center text-xs font-semibold text-white mb-3">
                    Continue →
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['Great food', 'Fast service', 'Cozy vibe', 'Good value'].map(kw => (
                      <div key={kw} className="bg-zinc-800 rounded-lg py-1.5 text-center text-[10px] text-zinc-400">{kw}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -inset-6 bg-violet-600/10 rounded-[3rem] blur-3xl -z-10" />
          </div>
        </div>
      </section>

      <div className="border-t border-white/[0.06]" />

      {/* How it works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-[200px_1fr] gap-16 items-start">
          <div className="md:sticky md:top-24">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">Process</p>
            <h2 className="text-3xl font-black tracking-tight leading-tight">Simple for you.<br />Simple for them.</h2>
          </div>
          <div>
            {[
              {
                n: '01',
                title: 'Customer scans your QR code',
                desc: 'Print or display your Revy QR code at checkout, on a receipt, or at the counter. One scan opens the review flow — no app, no login required.',
              },
              {
                n: '02',
                title: 'AI writes the review',
                desc: 'We ask for a star rating and a few keywords about their visit. Our AI generates 3 natural, human-sounding review templates to pick from in seconds.',
              },
              {
                n: '03',
                title: 'It gets posted to Google',
                desc: 'The customer picks their favourite template, we open Google Reviews, they paste and post. Done in under 30 seconds.',
              },
            ].map((step, i) => (
              <div key={step.n} className={`flex gap-8 py-8 ${i < 2 ? 'border-b border-white/[0.06]' : ''}`}>
                <div className="text-violet-600 font-black text-sm w-8 flex-shrink-0 pt-0.5">{step.n}</div>
                <div>
                  <h3 className="font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-white/[0.06]" />

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="mb-14">
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-3xl font-black tracking-tight">Built to protect and grow<br />your reputation.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden">
          {[
            {
              title: 'Negative feedback stays private',
              desc: 'Unhappy customers (1–3★) are routed to a private form — that feedback never reaches Google. Only you see it.',
            },
            {
              title: 'AI-written, human-sounding reviews',
              desc: 'Three templates per customer, each tailored to their rating and keywords. Natural language, not robotic filler.',
            },
            {
              title: 'Analytics dashboard',
              desc: 'Track scans, conversion rate, average rating, and private feedback per business in real time.',
            },
            {
              title: '16 business categories',
              desc: 'From restaurants to dentists to auto shops — industry-specific keywords and AI prompts for each type.',
            },
            {
              title: 'Instant QR code',
              desc: 'Add a business and your QR code is ready immediately. Download as PNG and print — no design tool needed.',
            },
            {
              title: 'No app required',
              desc: "The entire flow runs in your customer's mobile browser. Nothing to install or sign up for on their end.",
            },
          ].map(f => (
            <div key={f.title} className="bg-[#09090b] p-7">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mb-5" />
              <h3 className="font-semibold text-white text-sm mb-2">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-white/[0.06]" />

      {/* Business types */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-center gap-8">
          <div className="flex-shrink-0 md:w-48">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">Works for</p>
            <h2 className="text-xl font-black tracking-tight">16 business<br />categories</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'Restaurant','Café','Salon','Barbershop','Spa',
              'Dental','Medical','Auto Repair','HVAC','Plumbing',
              'Cleaning','Landscaping','Fitness','Hotel','Retail','Other',
            ].map(type => (
              <span key={type} className="text-xs text-zinc-400 border border-white/[0.08] px-3 py-1.5 rounded-md hover:border-white/20 hover:text-zinc-200 transition-colors cursor-default">
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-white/[0.06]" />

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-28 text-center">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5">
          Start collecting reviews<br />in the next 10 minutes.
        </h2>
        <p className="text-zinc-500 mb-10 max-w-sm mx-auto text-sm leading-relaxed">
          Free to get started. No credit card required. Set up your first business and get a QR code instantly.
        </p>
        <Link
          href="/sign-up"
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl text-sm transition-colors"
        >
          Create your free account →
        </Link>
        <p className="text-xs text-zinc-600 mt-5">
          Already have an account?{' '}
          <Link href="/sign-in" className="text-zinc-400 hover:text-white transition-colors">Sign in</Link>
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
              <span className="text-[10px] font-black">R</span>
            </div>
            <span className="text-sm text-zinc-500">Revy &copy; {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/sign-in" className="hover:text-white transition-colors">Sign in</Link>
            <Link href="/sign-up" className="hover:text-white transition-colors">Sign up</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
