'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Help() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <h1 className="text-3xl font-display font-bold text-white mb-2">How BlinkBack Works</h1>
        <p className="text-gray-400 mb-12">
          Everything you need to know about using BlinkBack for SMS reminders.
        </p>

        {/* Getting Started */}
        <section className="mb-12">
          <h2 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-400 text-sm">1</span>
            Getting Started
          </h2>
          <div className="card">
            <p className="text-gray-300 mb-4">
              BlinkBack uses your phone number as your identity. No passwords, no accounts to remember.
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-400">
              <li>Go to the <Link href="/dashboard" className="text-violet-400 hover:underline">Dashboard</Link></li>
              <li>Enter your phone number (US numbers only)</li>
              <li>Start creating reminders!</li>
            </ol>
          </div>
        </section>

        {/* Creating Reminders */}
        <section className="mb-12">
          <h2 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-coral-500/20 flex items-center justify-center text-coral-400 text-sm">2</span>
            Creating Reminders
          </h2>
          <div className="card">
            <p className="text-gray-300 mb-4">
              You can create reminders two ways:
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-white font-medium mb-2">Via Dashboard</h3>
                <p className="text-gray-400 text-sm">
                  Use the form on the dashboard to create reminders. Pick a date, time (on the hour), and enter your message.
                </p>
              </div>

              <div>
                <h3 className="text-white font-medium mb-2">Via Text Message</h3>
                <p className="text-gray-400 text-sm mb-3">
                  Text your reminder directly to the BlinkBack number. Use natural language!
                </p>
                <div className="space-y-2">
                  {[
                    'Buy milk tomorrow 9am',
                    'Call mom Saturday at 2pm',
                    'Submit report next Monday 10am',
                    'Take medicine in 2 hours',
                  ].map((example, i) => (
                    <div key={i} className="px-3 py-2 rounded-lg bg-slate font-mono text-sm text-violet-400">
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SMS Commands */}
        <section className="mb-12">
          <h2 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-mint-500/20 flex items-center justify-center text-mint-400 text-sm">3</span>
            SMS Commands
          </h2>
          <div className="card">
            <p className="text-gray-300 mb-4">
              Everything you can do on the dashboard, you can do via text:
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate">
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Command</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Description</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate">
                  <tr>
                    <td className="py-3 px-4 text-violet-400 font-mono">[text] [time]</td>
                    <td className="py-3 px-4 text-gray-300">Create reminder</td>
                    <td className="py-3 px-4 text-gray-500 font-mono">Buy milk tomorrow 9am</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-violet-400 font-mono">LIST</td>
                    <td className="py-3 px-4 text-gray-300">View all reminders</td>
                    <td className="py-3 px-4 text-gray-500 font-mono">LIST</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-violet-400 font-mono">DELETE [#]</td>
                    <td className="py-3 px-4 text-gray-300">Delete by number</td>
                    <td className="py-3 px-4 text-gray-500 font-mono">DELETE 1</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-violet-400 font-mono">EDIT [#] [text]</td>
                    <td className="py-3 px-4 text-gray-300">Edit reminder</td>
                    <td className="py-3 px-4 text-gray-500 font-mono">EDIT 1 Buy eggs Friday</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-violet-400 font-mono">SET timezone [zone]</td>
                    <td className="py-3 px-4 text-gray-300">Change timezone</td>
                    <td className="py-3 px-4 text-gray-500 font-mono">SET timezone America/Chicago</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-violet-400 font-mono">HELP</td>
                    <td className="py-3 px-4 text-gray-300">Show help</td>
                    <td className="py-3 px-4 text-gray-500 font-mono">HELP</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Timing */}
        <section className="mb-12">
          <h2 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center text-gold-400 text-sm">4</span>
            Timing & Delivery
          </h2>
          <div className="card">
            <div className="space-y-4 text-gray-300">
              <p>
                <strong className="text-white">Reminders fire on the hour.</strong> If you schedule something for 9:30am, it will be rounded to 10:00am.
              </p>
              <p>
                Our system checks for due reminders every hour and sends them out immediately. You&apos;ll receive your reminder text right at the top of the hour.
              </p>
              <p>
                <strong className="text-white">Timezone matters!</strong> Make sure your timezone is set correctly in <Link href="/dashboard/settings" className="text-violet-400 hover:underline">Settings</Link> so your reminders fire at the right time.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-xl font-display font-semibold text-white mb-4">FAQ</h2>
          <div className="space-y-4">
            {[
              {
                q: 'What phone numbers are supported?',
                a: 'Currently only US phone numbers (+1) are supported.',
              },
              {
                q: 'Is there a limit to how many reminders I can have?',
                a: 'Nope! Create as many reminders as you need.',
              },
              {
                q: 'What happens if I text the wrong format?',
                a: 'We\'ll try our best to understand you! If we can\'t parse your message, we\'ll send back a helpful error message with suggestions.',
              },
              {
                q: 'Can I set recurring reminders?',
                a: 'Not yet, but it\'s on our roadmap! For now, you\'ll need to create each reminder individually.',
              },
              {
                q: 'How do I delete my account?',
                a: 'Your "account" is just your phone number. There\'s no personal data stored besides your reminders. You can delete individual reminders, and they\'ll be removed from our system.',
              },
            ].map((faq, i) => (
              <div key={i} className="card">
                <h3 className="text-white font-medium mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link href="/dashboard" className="btn-primary text-lg px-8 py-4">
            Get Started Now
          </Link>
        </div>
      </main>
    </div>
  );
}

