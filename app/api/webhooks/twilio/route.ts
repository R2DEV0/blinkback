import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { generateTwiML } from '@/lib/twilio';
import { parseSMS, getHelpMessage } from '@/lib/sms-parser';
import { formatReminderTime } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const from = formData.get('From') as string;
    const body = formData.get('Body') as string;

    if (!from || !body) {
      return new NextResponse(generateTwiML('Invalid request'), {
        headers: { 'Content-Type': 'text/xml' },
      });
    }

    // Find or create user
    let { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('phone_number', from)
      .single();

    if (!user) {
      const { data: newUser, error } = await supabase
        .from('users')
        .insert({ phone_number: from })
        .select()
        .single();

      if (error) {
        return new NextResponse(generateTwiML('Sorry, something went wrong.'), {
          headers: { 'Content-Type': 'text/xml' },
        });
      }
      user = newUser;
    }

    const command = parseSMS(body, user.timezone);
    let responseMessage = '';

    switch (command.type) {
      case 'NEW': {
        const { data: reminder, error } = await supabase
          .from('reminders')
          .insert({
            user_id: user.id,
            message: command.message,
            scheduled_time: command.scheduledTime.toISOString(),
            status: 'pending',
          })
          .select()
          .single();

        if (error) {
          responseMessage = '❌ Failed to create reminder. Please try again.';
        } else {
          responseMessage = `✅ Got it! I'll remind you:\n"${command.message}"\n${formatReminderTime(reminder.scheduled_time)}`;
        }
        break;
      }

      case 'LIST': {
        const { data: reminders } = await supabase
          .from('reminders')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'pending')
          .order('scheduled_time', { ascending: true })
          .limit(10);

        if (!reminders?.length) {
          responseMessage = '📭 No pending reminders.\n\nText something like "Buy milk tomorrow 9am" to create one!';
        } else {
          responseMessage =
            '📋 Your reminders:\n\n' +
            reminders
              .map((r, i) => `${i + 1}. "${r.message}"\n   ${formatReminderTime(r.scheduled_time)}`)
              .join('\n\n');

          if (reminders.length === 10) {
            responseMessage += '\n\n(Showing first 10)';
          }
        }
        break;
      }

      case 'DELETE': {
        const { data: reminders } = await supabase
          .from('reminders')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'pending')
          .order('scheduled_time', { ascending: true });

        if (!reminders || reminders.length === 0) {
          responseMessage = '📭 No reminders to delete.';
        } else if (command.index < 1 || command.index > reminders.length) {
          responseMessage = `❌ Invalid number. You have ${reminders.length} reminder(s). Text LIST to see them.`;
        } else {
          const toDelete = reminders[command.index - 1];
          await supabase
            .from('reminders')
            .update({ status: 'cancelled' })
            .eq('id', toDelete.id);

          responseMessage = `🗑️ Deleted: "${toDelete.message}"`;
        }
        break;
      }

      case 'EDIT': {
        const { data: reminders } = await supabase
          .from('reminders')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'pending')
          .order('scheduled_time', { ascending: true });

        if (!reminders || reminders.length === 0) {
          responseMessage = '📭 No reminders to edit.';
        } else if (command.index < 1 || command.index > reminders.length) {
          responseMessage = `❌ Invalid number. You have ${reminders.length} reminder(s). Text LIST to see them.`;
        } else {
          const toEdit = reminders[command.index - 1];
          const { data: updated } = await supabase
            .from('reminders')
            .update({
              message: command.message,
              scheduled_time: command.scheduledTime.toISOString(),
            })
            .eq('id', toEdit.id)
            .select()
            .single();

          if (updated) {
            responseMessage = `✏️ Updated!\n"${updated.message}"\n${formatReminderTime(updated.scheduled_time)}`;
          } else {
            responseMessage = '❌ Failed to update reminder.';
          }
        }
        break;
      }

      case 'SETTINGS': {
        if (command.key === 'timezone') {
          const { error } = await supabase
            .from('users')
            .update({ timezone: command.value })
            .eq('id', user.id);

          if (error) {
            responseMessage = '❌ Failed to update timezone.';
          } else {
            responseMessage = `⚙️ Timezone updated to: ${command.value}`;
          }
        } else {
          responseMessage = `❓ Unknown setting: ${command.key}\n\nAvailable: timezone`;
        }
        break;
      }

      case 'HELP': {
        responseMessage = getHelpMessage();
        break;
      }

      default: {
        responseMessage =
          "❓ I didn't understand that.\n\nTry something like:\n\"Buy milk tomorrow 9am\"\n\nOr text HELP for commands.";
      }
    }

    return new NextResponse(generateTwiML(responseMessage), {
      headers: { 'Content-Type': 'text/xml' },
    });
  } catch (error) {
    console.error('Twilio webhook error:', error);
    return new NextResponse(generateTwiML('Sorry, something went wrong.'), {
      headers: { 'Content-Type': 'text/xml' },
    });
  }
}

// Twilio sends a GET request for webhook verification
export async function GET() {
  return NextResponse.json({ status: 'ok', message: 'BlinkBack Twilio webhook' });
}

