import { Handler, schedule } from '@netlify/functions';
import { createClient } from '@supabase/supabase-js';
import twilio from 'twilio';

// Initialize clients
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

interface ReminderWithUser {
  id: string;
  message: string;
  scheduled_time: string;
  users: {
    phone_number: string;
  };
}

const handler: Handler = async (event, context) => {
  console.log('Running send-reminders cron job...');

  try {
    const now = new Date();
    // Round to current hour (start of hour)
    now.setMinutes(0, 0, 0);

    const hourStart = now.toISOString();
    // End of the hour
    const hourEnd = new Date(now.getTime() + 60 * 60 * 1000).toISOString();

    console.log(`Checking for reminders between ${hourStart} and ${hourEnd}`);

    // Get all pending reminders scheduled for this hour
    const { data: reminders, error: fetchError } = await supabase
      .from('reminders')
      .select(`
        id,
        message,
        scheduled_time,
        users (
          phone_number
        )
      `)
      .eq('status', 'pending')
      .gte('scheduled_time', hourStart)
      .lt('scheduled_time', hourEnd) as { data: ReminderWithUser[] | null; error: any };

    if (fetchError) {
      console.error('Error fetching reminders:', fetchError);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Failed to fetch reminders' }),
      };
    }

    if (!reminders || reminders.length === 0) {
      console.log('No reminders to send this hour');
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'No reminders to send', count: 0 }),
      };
    }

    console.log(`Found ${reminders.length} reminders to send`);

    let sentCount = 0;
    let failedCount = 0;

    // Send each reminder
    for (const reminder of reminders) {
      try {
        // Send SMS
        await twilioClient.messages.create({
          body: `⏰ Reminder: ${reminder.message}`,
          from: twilioPhoneNumber,
          to: reminder.users.phone_number,
        });

        // Mark as sent
        await supabase
          .from('reminders')
          .update({
            status: 'sent',
            sent_at: new Date().toISOString(),
          })
          .eq('id', reminder.id);

        sentCount++;
        console.log(`Sent reminder ${reminder.id} to ${reminder.users.phone_number}`);
      } catch (sendError) {
        failedCount++;
        console.error(`Failed to send reminder ${reminder.id}:`, sendError);
        
        // Optionally mark as failed or retry later
        // For now, we'll leave it as pending so it gets picked up next hour
      }
    }

    const summary = {
      message: 'Cron job completed',
      total: reminders.length,
      sent: sentCount,
      failed: failedCount,
      timestamp: new Date().toISOString(),
    };

    console.log('Cron job summary:', summary);

    return {
      statusCode: 200,
      body: JSON.stringify(summary),
    };
  } catch (error) {
    console.error('Cron job error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};

// Schedule to run every hour at minute 0
export { handler };

