import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendSMS } from '@/lib/twilio';

function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber } = body;

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number required' }, { status: 400 });
    }

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('phone_number', phoneNumber)
      .single();

    if (existingUser) {
      // User already verified, let them through
      return NextResponse.json({ verified: true, message: 'Phone already verified' });
    }

    // Generate a 6-digit code
    const code = generateCode();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Delete any existing codes for this phone
    await supabase
      .from('verification_codes')
      .delete()
      .eq('phone_number', phoneNumber);

    // Store the new code
    const { error: insertError } = await supabase
      .from('verification_codes')
      .insert({
        phone_number: phoneNumber,
        code,
        expires_at: expiresAt.toISOString(),
      });

    if (insertError) {
      console.error('Failed to store verification code:', insertError);
      return NextResponse.json({ error: 'Failed to create verification code' }, { status: 500 });
    }

    // Send SMS with the code via Twilio
    const sent = await sendSMS(
      phoneNumber,
      `Your BlinkBack verification code is: ${code}\n\nThis code expires in 10 minutes.`
    );

    if (!sent) {
      return NextResponse.json({ error: 'Failed to send SMS. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Verification code sent'
    });
  } catch (error) {
    console.error('Send code error:', error);
    return NextResponse.json({ error: 'Failed to send verification code' }, { status: 500 });
  }
}

