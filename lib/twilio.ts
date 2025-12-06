import twilio from 'twilio';

let twilioClientInstance: ReturnType<typeof twilio> | null = null;

function getTwilioClient() {
  if (twilioClientInstance) {
    return twilioClientInstance;
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;

  if (!accountSid || !authToken) {
    throw new Error('Missing Twilio environment variables');
  }

  twilioClientInstance = twilio(accountSid, authToken);
  return twilioClientInstance;
}

export const twilioClient = {
  get messages() {
    return getTwilioClient().messages;
  },
};

export async function sendSMS(to: string, body: string): Promise<boolean> {
  const phoneNumber = process.env.TWILIO_PHONE_NUMBER;
  
  if (!phoneNumber) {
    throw new Error('Missing TWILIO_PHONE_NUMBER environment variable');
  }

  try {
    await getTwilioClient().messages.create({
      body,
      from: phoneNumber,
      to,
    });
    return true;
  } catch (error) {
    console.error('Failed to send SMS:', error);
    return false;
  }
}

export function generateTwiML(message: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>${escapeXml(message)}</Message>
</Response>`;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
