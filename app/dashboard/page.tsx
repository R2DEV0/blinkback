'use client';

import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import ReminderForm from '@/components/ReminderForm';
import ReminderList from '@/components/ReminderList';
import PhoneInput from '@/components/PhoneInput';
import { Reminder } from '@/lib/supabase';

export default function Dashboard() {
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'sent' | 'cancelled'>('pending');

  // Load phone number from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('blinkback_phone');
    if (saved) {
      setPhoneNumber(saved);
    } else {
      setIsLoading(false);
    }
  }, []);

  // Fetch reminders
  const fetchReminders = useCallback(async () => {
    if (!phoneNumber) return;

    setIsLoading(true);
    try {
      const params = new URLSearchParams({ phone: phoneNumber });
      if (filter !== 'all') {
        params.append('status', filter);
      }

      const res = await fetch(`/api/reminders?${params}`);
      const data = await res.json();

      if (data.reminders) {
        setReminders(data.reminders);
      }
    } catch (error) {
      console.error('Failed to fetch reminders:', error);
    } finally {
      setIsLoading(false);
    }
  }, [phoneNumber, filter]);

  useEffect(() => {
    if (phoneNumber) {
      fetchReminders();
    }
  }, [phoneNumber, filter, fetchReminders]);

  const handlePhoneSubmit = (phone: string) => {
    localStorage.setItem('blinkback_phone', phone);
    setPhoneNumber(phone);
  };

  const handleCreateReminder = async (data: { message: string; scheduledTime: string }) => {
    const res = await fetch('/api/reminders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phoneNumber,
        message: data.message,
        scheduledTime: data.scheduledTime,
      }),
    });

    if (res.ok) {
      fetchReminders();
    }
  };

  const handleEditReminder = async (data: { message: string; scheduledTime: string }) => {
    if (!editingReminder) return;

    const res = await fetch(`/api/reminders/${editingReminder.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: data.message,
        scheduledTime: data.scheduledTime,
      }),
    });

    if (res.ok) {
      setEditingReminder(null);
      fetchReminders();
    }
  };

  const handleDeleteReminder = async (id: string) => {
    const res = await fetch(`/api/reminders/${id}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      fetchReminders();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('blinkback_phone');
    setPhoneNumber(null);
    setReminders([]);
  };

  // Show phone input if not logged in
  if (!phoneNumber) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-500 to-coral-500 flex items-center justify-center">
              <span className="text-white font-bold text-2xl">⚡</span>
            </div>
            <h1 className="text-2xl font-display font-bold text-white">Welcome to BlinkBack</h1>
            <p className="text-gray-400 mt-2">Enter your phone number to get started</p>
          </div>
          <PhoneInput onSubmit={handlePhoneSubmit} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-white">Your Reminders</h1>
            <p className="text-gray-400 mt-1">
              Logged in as <span className="text-violet-400 font-mono">{phoneNumber}</span>
            </p>
          </div>
          <button onClick={handleLogout} className="btn-secondary text-sm">
            Switch Number
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left column - Form */}
          <div className="lg:col-span-1">
            <ReminderForm
              phoneNumber={phoneNumber}
              editingReminder={editingReminder}
              onSubmit={editingReminder ? handleEditReminder : handleCreateReminder}
              onCancel={editingReminder ? () => setEditingReminder(null) : undefined}
            />

            {/* Quick tip */}
            <div className="mt-6 glass rounded-xl p-4">
              <h4 className="text-sm font-medium text-white mb-2">💡 Quick Tip</h4>
              <p className="text-gray-400 text-sm">
                You can also text reminders directly to your BlinkBack number! Just send:
              </p>
              <code className="block mt-2 text-violet-400 text-sm font-mono bg-slate rounded px-2 py-1">
                Buy groceries Saturday 10am
              </code>
            </div>
          </div>

          {/* Right column - List */}
          <div className="lg:col-span-2">
            {/* Filter tabs */}
            <div className="flex items-center gap-2 mb-6">
              {(['pending', 'sent', 'cancelled', 'all'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filter === f
                      ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {/* Reminders list */}
            <ReminderList
              reminders={reminders}
              isLoading={isLoading}
              onDelete={handleDeleteReminder}
              onEdit={setEditingReminder}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
