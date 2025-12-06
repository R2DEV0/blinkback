'use client';

import { useState } from 'react';
import { Reminder } from '@/lib/supabase';
import { formatReminderTime, formatRelativeTime, getReminderStatusBadge } from '@/lib/utils';

interface ReminderCardProps {
  reminder: Reminder;
  index: number;
  onDelete: (id: string) => Promise<void>;
  onEdit: (reminder: Reminder) => void;
}

export default function ReminderCard({ reminder, index, onDelete, onEdit }: ReminderCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const statusBadge = getReminderStatusBadge(reminder.status, reminder.scheduled_time);

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    await onDelete(reminder.id);
    setIsDeleting(false);
  };

  return (
    <div
      className={`card group animate-slide-up stagger-${Math.min(index + 1, 5)}`}
      style={{ animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Index number */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate flex items-center justify-center text-sm font-mono text-gray-400">
          {index + 1}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-lg font-medium text-white mb-2 break-words">
            {reminder.message}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            {/* Scheduled time */}
            <div className="flex items-center gap-1.5 text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{formatReminderTime(reminder.scheduled_time)}</span>
            </div>

            {/* Relative time */}
            <span className="text-gray-500">•</span>
            <span className="text-gray-500">{formatRelativeTime(reminder.scheduled_time)}</span>

            {/* Status badge */}
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusBadge.className}`}
            >
              {statusBadge.text}
            </span>
          </div>
        </div>

        {/* Actions */}
        {reminder.status === 'pending' && (
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() => onEdit(reminder)}
              className="p-2 rounded-lg bg-slate hover:bg-violet-500/20 text-gray-400 hover:text-violet-400 transition-colors"
              title="Edit"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-2 rounded-lg bg-slate hover:bg-coral-500/20 text-gray-400 hover:text-coral-400 transition-colors disabled:opacity-50"
              title="Delete"
            >
              {isDeleting ? (
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

