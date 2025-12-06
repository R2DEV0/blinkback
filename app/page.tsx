'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-coral-500/10 blur-3xl" />
          <div className="absolute -bottom-40 right-1/3 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          {/* Nav */}
          <nav className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-coral-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">⚡</span>
              </div>
              <span className="font-display font-bold text-2xl gradient-text">BlinkBack</span>
            </div>
            <Link href="/dashboard" className="btn-secondary">
              Open Dashboard
            </Link>
          </nav>

          {/* Hero content */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-sm font-medium mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              SMS-Powered Reminders
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white mb-6 animate-slide-up">
              Never forget
              <span className="gradient-text"> anything</span>
              <br />
              again
            </h1>

            <p className="text-xl text-gray-400 mb-10 animate-slide-up stagger-1" style={{ animationFillMode: 'both' }}>
              Set reminders via text message or dashboard.
              <br />
              We&apos;ll text you back exactly when you need it.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2" style={{ animationFillMode: 'both' }}>
              <Link href="/dashboard" className="btn-primary text-lg px-8 py-4">
                Get Started Free
              </Link>
              <Link href="/help" className="btn-secondary text-lg px-8 py-4">
                How It Works
              </Link>
            </div>
          </div>

          {/* Demo phone mockup */}
          <div className="mt-20 max-w-sm mx-auto animate-float">
            <div className="glass rounded-3xl p-4 glow-violet">
              <div className="bg-charcoal rounded-2xl p-4 space-y-3">
                {/* Incoming message */}
                <div className="flex justify-start">
                  <div className="bg-slate rounded-2xl rounded-tl-none px-4 py-2 max-w-[80%]">
                    <p className="text-white text-sm">Buy milk tomorrow 9am</p>
                  </div>
                </div>

                {/* Response */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-violet-500 to-violet-600 rounded-2xl rounded-tr-none px-4 py-2 max-w-[80%]">
                    <p className="text-white text-sm">
                      ✅ Got it! I&apos;ll remind you:
                      <br />
                      &quot;Buy milk&quot;
                      <br />
                      Tomorrow at 9:00 AM
                    </p>
                  </div>
                </div>

                {/* Later reminder */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-gold-500 to-gold-400 rounded-2xl rounded-tr-none px-4 py-2 max-w-[80%]">
                    <p className="text-charcoal text-sm font-medium">
                      ⏰ Reminder: Buy milk
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 border-t border-slate">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center text-white mb-4">
            Simple yet powerful
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Everything you need to stay on top of your tasks, nothing you don&apos;t.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card text-center group hover:glow-violet">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-600/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">Text to Create</h3>
              <p className="text-gray-400 text-sm">
                Just text what you want to remember and when. Natural language, no app needed.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card text-center group hover:glow-coral">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-coral-500/20 to-coral-600/20 flex items-center justify-center text-coral-400 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">Dashboard Control</h3>
              <p className="text-gray-400 text-sm">
                View, edit, and manage all your reminders from a beautiful web dashboard.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card text-center group hover:glow-mint">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-mint-500/20 to-mint-600/20 flex items-center justify-center text-mint-400 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">On-Time Delivery</h3>
              <p className="text-gray-400 text-sm">
                Reminders fire on the hour, exactly when you expect them. Reliable and consistent.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SMS Commands Section */}
      <div className="py-24 border-t border-slate">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center text-white mb-4">
            SMS Commands
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Control everything via text. Same power as the dashboard, right from your phone.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { cmd: 'Buy milk tomorrow 9am', desc: 'Create a reminder' },
              { cmd: 'LIST', desc: 'View all reminders' },
              { cmd: 'DELETE 1', desc: 'Delete reminder #1' },
              { cmd: 'EDIT 1 Buy eggs Friday 10am', desc: 'Edit reminder #1' },
              { cmd: 'SET timezone America/Chicago', desc: 'Change timezone' },
              { cmd: 'HELP', desc: 'Show all commands' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-xl p-4">
                <code className="text-violet-400 text-sm font-mono">{item.cmd}</code>
                <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-slate">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <p>Built with ⚡ by BlinkBack</p>
        </div>
      </footer>
    </div>
  );
}

