import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber, code } = body;

    if (!phoneNumber || !code) {
      return NextResponse.json({ error: 'Phone number and code required' }, { status: 400 });
    }

    // Check if user already exists (already verified)
    const { data: existingUser } = await supabase
      .from('users')
      .select('*')
      .eq('phone_number', phoneNumber)
      .single();

    if (existingUser) {
      return NextResponse.json({ verified: true, user: existingUser });
    }

    // Find the verification code
    const { data: verification, error: fetchError } = await supabase
      .from('verification_codes')
      .select('*')
      .eq('phone_number', phoneNumber)
      .eq('code', code)
      .eq('verified', false)
      .single();

    if (fetchError || !verification) {
      return NextResponse.json({ error: 'Invalid verification code' }, { status: 400 });
    }

    // Check if expired
    if (new Date(verification.expires_at) < new Date()) {
      // Delete expired code
      await supabase
        .from('verification_codes')
        .delete()
        .eq('id', verification.id);
      
      return NextResponse.json({ error: 'Verification code expired' }, { status: 400 });
    }

    // Mark as verified
    await supabase
      .from('verification_codes')
      .update({ verified: true })
      .eq('id', verification.id);

    // Create the user now that they're verified
    const { data: newUser, error: createError } = await supabase
      .from('users')
      .insert({
        phone_number: phoneNumber,
        timezone: 'America/New_York',
      })
      .select()
      .single();

    if (createError) {
      console.error('Failed to create user:', createError);
      return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
    }

    // Clean up the verification code
    await supabase
      .from('verification_codes')
      .delete()
      .eq('phone_number', phoneNumber);

    return NextResponse.json({ verified: true, user: newUser, isNew: true });
  } catch (error) {
    console.error('Verify code error:', error);
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}

