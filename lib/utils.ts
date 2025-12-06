import { format, formatDistanceToNow, isPast, isToday, isTomorrow } from 'date-fns';

export function formatReminderTime(dateString: string): string {
  const date = new Date(dateString);
  
  if (isToday(date)) {
    return `Today at ${format(date, 'h:mm a')}`;
  }
  
  if (isTomorrow(date)) {
    return `Tomorrow at ${format(date, 'h:mm a')}`;
  }
  
  return format(date, "EEE, MMM d 'at' h:mm a");
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  
  if (isPast(date)) {
    return 'Overdue';
  }
  
  return formatDistanceToNow(date, { addSuffix: true });
}

export function getReminderStatusColor(status: string, scheduledTime: string): string {
  if (status === 'sent') return 'text-mint-400';
  if (status === 'cancelled') return 'text-gray-500';
  
  const date = new Date(scheduledTime);
  if (isPast(date)) return 'text-coral-400';
  if (isToday(date)) return 'text-gold-400';
  
  return 'text-violet-400';
}

export function getReminderStatusBadge(status: string, scheduledTime: string): {
  text: string;
  className: string;
} {
  if (status === 'sent') {
    return { text: 'Sent', className: 'bg-mint-500/20 text-mint-400 border-mint-500/30' };
  }
  if (status === 'cancelled') {
    return { text: 'Cancelled', className: 'bg-gray-500/20 text-gray-400 border-gray-500/30' };
  }
  
  const date = new Date(scheduledTime);
  if (isPast(date)) {
    return { text: 'Overdue', className: 'bg-coral-500/20 text-coral-400 border-coral-500/30' };
  }
  if (isToday(date)) {
    return { text: 'Today', className: 'bg-gold-500/20 text-gold-400 border-gold-500/30' };
  }
  
  return { text: 'Scheduled', className: 'bg-violet-500/20 text-violet-400 border-violet-500/30' };
}

export function roundToHour(date: Date): Date {
  const rounded = new Date(date);
  const minutes = rounded.getMinutes();
  rounded.setMinutes(0, 0, 0);
  if (minutes >= 30) {
    rounded.setHours(rounded.getHours() + 1);
  }
  return rounded;
}

export function getTimezones(): { value: string; label: string }[] {
  return [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'America/Anchorage', label: 'Alaska Time (AKT)' },
    { value: 'Pacific/Honolulu', label: 'Hawaii Time (HT)' },
    { value: 'Europe/London', label: 'London (GMT/BST)' },
    { value: 'Europe/Paris', label: 'Paris (CET/CEST)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { value: 'Australia/Sydney', label: 'Sydney (AEST)' },
  ];
}

