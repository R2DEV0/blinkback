'use client';

import { Reminder } from '@/lib/supabase';
import ReminderCard from './ReminderCard';

interface ReminderListProps {
  reminders: Reminder[];
  isLoading: boolean;
  onDelete: (id: string) => Promise<void>;
  onEdit: (reminder: Reminder) => void;
}

export default function ReminderList({
  reminders,
  isLoading,
  onDelete,
  onEdit,
}: ReminderListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card animate-pulse">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-slate" />
              <div className="flex-1 space-y-3">
                <div className="h-5 bg-slate rounded w-3/4" />
                <div className="h-4 bg-slate rounded w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (reminders.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </div>
        <h3 className="text-lg font-display font-semibold text-white mb-2">
          No reminders yet
        </h3>
        <p className="text-gray-400 mb-4">
          Create your first reminder above or text your phone number!
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm">
          <span>💡</span>
          <span>Try: &quot;Buy milk tomorrow 9am&quot;</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reminders.map((reminder, index) => (
        <ReminderCard
          key={reminder.id}
          reminder={reminder}
          index={index}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

