import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { roundToHour } from '@/lib/utils';

// GET /api/reminders - List all reminders for a user
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const phoneNumber = searchParams.get('phone');
  const status = searchParams.get('status');

  if (!phoneNumber) {
    return NextResponse.json({ error: 'Phone number required' }, { status: 400 });
  }

  // Get user
  const { data: user, error: userError } = await supabase
    .from('users')
    .select('id')
    .eq('phone_number', phoneNumber)
    .single();

  if (userError || !user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  // Build query
  let query = supabase
    .from('reminders')
    .select('*')
    .eq('user_id', user.id)
    .order('scheduled_time', { ascending: true });

  if (status) {
    query = query.eq('status', status);
  }

  const { data: reminders, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ reminders });
}

// POST /api/reminders - Create a new reminder
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber, message, scheduledTime } = body;

    if (!phoneNumber || !message || !scheduledTime) {
      return NextResponse.json(
        { error: 'Phone number, message, and scheduled time are required' },
        { status: 400 }
      );
    }

    // Get or create user
    let { data: user } = await supabase
      .from('users')
      .select('id')
      .eq('phone_number', phoneNumber)
      .single();

    if (!user) {
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert({ phone_number: phoneNumber })
        .select('id')
        .single();

      if (createError) {
        return NextResponse.json({ error: createError.message }, { status: 500 });
      }
      user = newUser;
    }

    // Round time to hour
    const roundedTime = roundToHour(new Date(scheduledTime));

    // Create reminder
    const { data: reminder, error } = await supabase
      .from('reminders')
      .insert({
        user_id: user.id,
        message,
        scheduled_time: roundedTime.toISOString(),
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ reminder }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

