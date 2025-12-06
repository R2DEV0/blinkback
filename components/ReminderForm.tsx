'use client';

import { useState, useEffect } from 'react';
import { Reminder } from '@/lib/supabase';
import { roundToHour } from '@/lib/utils';
import { format } from 'date-fns';

interface ReminderFormProps {
  phoneNumber: string;
  editingReminder?: Reminder | null;
  onSubmit: (data: { message: string; scheduledTime: string }) => Promise<void>;
  onCancel?: () => void;
}

export default function ReminderForm({
  phoneNumber,
  editingReminder,
  onSubmit,
  onCancel,
}: ReminderFormProps) {
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Initialize form when editing
  useEffect(() => {
    if (editingReminder) {
      setMessage(editingReminder.message);
      const scheduledDate = new Date(editingReminder.scheduled_time);
      setDate(format(scheduledDate, 'yyyy-MM-dd'));
      setTime(format(scheduledDate, 'HH:00'));
    } else {
      // Default to tomorrow at 9am
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(9, 0, 0, 0);
      setDate(format(tomorrow, 'yyyy-MM-dd'));
      setTime('09:00');
    }
  }, [editingReminder]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!message.trim()) {
      setError('Please enter a reminder message');
      return;
    }

    if (!date || !time) {
      setError('Please select a date and time');
      return;
    }

    // Combine date and time
    const scheduledTime = new Date(`${date}T${time}:00`);
    const roundedTime = roundToHour(scheduledTime);

    // Ensure it's in the future
    if (roundedTime <= new Date()) {
      setError('Please select a future date and time');
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        message: message.trim(),
        scheduledTime: roundedTime.toISOString(),
      });

      // Reset form if not editing
      if (!editingReminder) {
        setMessage('');
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setDate(format(tomorrow, 'yyyy-MM-dd'));
        setTime('09:00');
      }
    } catch (err) {
      setError('Failed to save reminder. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate hour options (on the hour only)
  const hourOptions = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0');
    const displayHour = i === 0 ? 12 : i > 12 ? i - 12 : i;
    const amPm = i < 12 ? 'AM' : 'PM';
    hourOptions.push(
      <option key={hour} value={`${hour}:00`}>
        {displayHour}:00 {amPm}
      </option>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 className="text-lg font-display font-semibold text-white mb-4">
        {editingReminder ? 'Edit Reminder' : 'New Reminder'}
      </h3>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-coral-500/10 border border-coral-500/30 text-coral-400 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {/* Message input */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1.5">
            What do you want to be reminded about?
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Buy milk, Call mom, Submit report..."
            className="input-field resize-none"
            rows={3}
          />
        </div>

        {/* Date and time - stacked vertically */}
        <div className="space-y-4">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-400 mb-1.5">
              Date
            </label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={format(new Date(), 'yyyy-MM-dd')}
              className="input-field"
            />
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-400 mb-1.5">
              Time (on the hour)
            </label>
            <select
              id="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="input-field"
            >
              {hourOptions}
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="spinner" />
                <span>Saving...</span>
              </>
            ) : (
              <>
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
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                <span>{editingReminder ? 'Update Reminder' : 'Add Reminder'}</span>
              </>
            )}
          </button>

          {editingReminder && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
