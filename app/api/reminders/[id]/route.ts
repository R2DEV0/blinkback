import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { roundToHour } from '@/lib/utils';

// GET /api/reminders/[id] - Get a single reminder
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { data: reminder, error } = await supabase
    .from('reminders')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !reminder) {
    return NextResponse.json({ error: 'Reminder not found' }, { status: 404 });
  }

  return NextResponse.json({ reminder });
}

// PUT /api/reminders/[id] - Update a reminder
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { message, scheduledTime, status } = body;

    const updates: Record<string, unknown> = {};

    if (message !== undefined) {
      updates.message = message;
    }

    if (scheduledTime !== undefined) {
      updates.scheduled_time = roundToHour(new Date(scheduledTime)).toISOString();
    }

    if (status !== undefined) {
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No updates provided' }, { status: 400 });
    }

    const { data: reminder, error } = await supabase
      .from('reminders')
      .update(updates)
      .eq('id', params.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!reminder) {
      return NextResponse.json({ error: 'Reminder not found' }, { status: 404 });
    }

    return NextResponse.json({ reminder });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

// DELETE /api/reminders/[id] - Delete (cancel) a reminder
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Soft delete by setting status to cancelled
  const { data: reminder, error } = await supabase
    .from('reminders')
    .update({ status: 'cancelled' })
    .eq('id', params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!reminder) {
    return NextResponse.json({ error: 'Reminder not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, reminder });
}

