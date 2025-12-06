'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getTimezones } from '@/lib/utils';
import { User } from '@/lib/supabase';

export default function Settings() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [timezone, setTimezone] = useState('America/New_York');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const timezones = getTimezones();

  useEffect(() => {
    const saved = localStorage.getItem('blinkback_phone');
    if (!saved) {
      router.push('/dashboard');
      return;
    }
    setPhoneNumber(saved);

    // Fetch user settings
    fetch(`/api/users?phone=${encodeURIComponent(saved)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setTimezone(data.user.timezone || 'America/New_York');
        }
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [router]);

  const handleSave = async () => {
    if (!phoneNumber) return;

    setIsSaving(true);
    setMessage(null);

    try {
      const res = await fetch('/api/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, timezone }),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Settings saved successfully!' });
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save settings. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all local data? This will log you out.')) {
      localStorage.removeItem('blinkback_phone');
      router.push('/dashboard');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
          <div className="card animate-pulse">
            <div className="h-8 bg-slate rounded w-1/3 mb-6" />
            <div className="space-y-4">
              <div className="h-12 bg-slate rounded" />
              <div className="h-12 bg-slate rounded" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <h1 className="text-3xl font-display font-bold text-white mb-8">Settings</h1>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl border ${
              message.type === 'success'
                ? 'bg-mint-500/10 border-mint-500/30 text-mint-400'
                : 'bg-coral-500/10 border-coral-500/30 text-coral-400'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Account info */}
        <div className="card mb-6">
          <h2 className="text-lg font-display font-semibold text-white mb-4">Account</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">
                Phone Number
              </label>
              <div className="input-field bg-slate/50 text-gray-400 cursor-not-allowed">
                {phoneNumber}
              </div>
              <p className="text-gray-500 text-xs mt-1">
                Your phone number cannot be changed. Create a new session with a different number if needed.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">
                Member Since
              </label>
              <div className="input-field bg-slate/50 text-gray-400 cursor-not-allowed">
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : 'Unknown'}
              </div>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="card mb-6">
          <h2 className="text-lg font-display font-semibold text-white mb-4">Preferences</h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="timezone" className="block text-sm font-medium text-gray-400 mb-1.5">
                Timezone
              </label>
              <select
                id="timezone"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="input-field"
              >
                {timezones.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
              <p className="text-gray-500 text-xs mt-1">
                Used for interpreting times in your text messages. You can also set this via SMS: 
                <code className="text-violet-400 ml-1">SET timezone America/Chicago</code>
              </p>
            </div>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="btn-primary"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* SMS Commands Reference */}
        <div className="card mb-6">
          <h2 className="text-lg font-display font-semibold text-white mb-4">SMS Commands</h2>
          <p className="text-gray-400 text-sm mb-4">
            You can manage your reminders via text message using these commands:
          </p>

          <div className="space-y-3">
            {[
              { cmd: '[reminder text] [time]', desc: 'Create a new reminder', example: 'Buy milk tomorrow 9am' },
              { cmd: 'LIST', desc: 'View all pending reminders', example: 'LIST' },
              { cmd: 'DELETE [#]', desc: 'Delete a reminder by number', example: 'DELETE 1' },
              { cmd: 'EDIT [#] [new text]', desc: 'Edit a reminder', example: 'EDIT 1 Buy eggs Friday 10am' },
              { cmd: 'SET timezone [zone]', desc: 'Change your timezone', example: 'SET timezone America/Chicago' },
              { cmd: 'HELP', desc: 'Show help message', example: 'HELP' },
            ].map((item, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <code className="text-violet-400 text-sm font-mono">{item.cmd}</code>
                    <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                  </div>
                  <code className="text-gray-500 text-xs font-mono shrink-0">{item.example}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Danger zone */}
        <div className="card border-coral-500/30">
          <h2 className="text-lg font-display font-semibold text-coral-400 mb-4">Danger Zone</h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Clear Local Data</p>
              <p className="text-gray-400 text-sm">
                This will log you out and clear your stored phone number from this browser.
              </p>
            </div>
            <button onClick={handleClearData} className="btn-danger shrink-0">
              Clear Data
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

