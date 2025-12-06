import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET /api/users - Get user by phone number
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const phoneNumber = searchParams.get('phone');

  if (!phoneNumber) {
    return NextResponse.json({ error: 'Phone number required' }, { status: 400 });
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('phone_number', phoneNumber)
    .single();

  if (error || !user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({ user });
}

// POST /api/users - Create or get user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber, timezone } = body;

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number required' }, { status: 400 });
    }

    // Try to find existing user
    let { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('phone_number', phoneNumber)
      .single();

    if (user) {
      return NextResponse.json({ user, isNew: false });
    }

    // Create new user
    const { data: newUser, error } = await supabase
      .from('users')
      .insert({
        phone_number: phoneNumber,
        timezone: timezone || 'America/New_York',
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ user: newUser, isNew: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

// PUT /api/users - Update user settings (creates user if doesn't exist)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber, timezone } = body;

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number required' }, { status: 400 });
    }

    if (!timezone) {
      return NextResponse.json({ error: 'No updates provided' }, { status: 400 });
    }

    // Upsert: insert if not exists, update if exists
    const { data: user, error } = await supabase
      .from('users')
      .upsert(
        { phone_number: phoneNumber, timezone },
        { onConflict: 'phone_number' }
      )
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('PUT /api/users error:', error);
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

