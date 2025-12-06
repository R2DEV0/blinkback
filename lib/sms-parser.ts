import * as chrono from 'chrono-node';

export type SMSCommand =
  | { type: 'NEW'; message: string; scheduledTime: Date }
  | { type: 'LIST' }
  | { type: 'DELETE'; index: number }
  | { type: 'EDIT'; index: number; message: string; scheduledTime: Date }
  | { type: 'HELP' }
  | { type: 'SETTINGS'; key: string; value: string }
  | { type: 'UNKNOWN'; raw: string };

export function parseSMS(body: string, timezone: string = 'America/New_York'): SMSCommand {
  const text = body.trim();
  const upperText = text.toUpperCase();

  // LIST command
  if (upperText === 'LIST' || upperText === 'REMINDERS' || upperText === 'SHOW') {
    return { type: 'LIST' };
  }

  // HELP command
  if (upperText === 'HELP' || upperText === '?' || upperText === 'COMMANDS') {
    return { type: 'HELP' };
  }

  // DELETE command: "DELETE 1" or "CANCEL 1" or "REMOVE 1"
  const deleteMatch = text.match(/^(DELETE|CANCEL|REMOVE)\s+(\d+)$/i);
  if (deleteMatch) {
    return { type: 'DELETE', index: parseInt(deleteMatch[2]) };
  }

  // EDIT command: "EDIT 1 new message tomorrow 9am"
  const editMatch = text.match(/^EDIT\s+(\d+)\s+(.+)$/i);
  if (editMatch) {
    const parsed = parseReminderText(editMatch[2], timezone);
    if (parsed) {
      return { type: 'EDIT', index: parseInt(editMatch[1]), ...parsed };
    }
  }

  // SETTINGS command: "SETTINGS timezone America/Chicago" or "SET timezone America/Chicago"
  const settingsMatch = text.match(/^(SETTINGS|SET)\s+(\w+)\s+(.+)$/i);
  if (settingsMatch) {
    return { type: 'SETTINGS', key: settingsMatch[2].toLowerCase(), value: settingsMatch[3] };
  }

  // NEW command (explicit): "NEW buy milk tomorrow 9am" or "REMIND buy milk tomorrow 9am"
  const newMatch = text.match(/^(NEW|REMIND|ADD)\s+(.+)$/i);
  if (newMatch) {
    const parsed = parseReminderText(newMatch[2], timezone);
    if (parsed) {
      return { type: 'NEW', ...parsed };
    }
  }

  // Implicit NEW (just send the reminder text): "buy milk tomorrow 9am"
  const parsed = parseReminderText(text, timezone);
  if (parsed) {
    return { type: 'NEW', ...parsed };
  }

  return { type: 'UNKNOWN', raw: text };
}

export function parseReminderText(
  text: string,
  timezone: string = 'America/New_York'
): { message: string; scheduledTime: Date } | null {
  // Use chrono to parse natural language dates
  const results = chrono.parse(text, new Date(), { forwardDate: true });

  if (results.length === 0) return null;

  const dateResult = results[0];
  let scheduledTime = dateResult.start.date();

  // Round to the nearest hour (reminders fire on the hour)
  const minutes = scheduledTime.getMinutes();
  scheduledTime.setMinutes(0, 0, 0);
  if (minutes >= 30) {
    scheduledTime.setHours(scheduledTime.getHours() + 1);
  }

  // Make sure the time is in the future
  if (scheduledTime <= new Date()) {
    // If time already passed today, push to tomorrow
    scheduledTime.setDate(scheduledTime.getDate() + 1);
  }

  // Extract the message by removing the date portion
  let message = text.replace(dateResult.text, '').trim();
  
  // Clean up any extra spaces or trailing "at", "on", etc.
  message = message.replace(/\s+(at|on|by|for|in)\s*$/i, '').trim();
  
  // If no message left, use the original text
  if (!message) {
    message = text;
  }

  return { message, scheduledTime };
}

export function getHelpMessage(): string {
  return `📱 BlinkBack Commands:

• Just text your reminder:
  "Buy milk tomorrow 9am"
  "Call mom Saturday 2pm"

• LIST - View all reminders
• DELETE [#] - Delete reminder
• EDIT [#] [text] - Edit reminder
• SET timezone [zone] - Set timezone
  (e.g., America/Chicago)
• HELP - Show this message

Times are rounded to the hour.`;
}

