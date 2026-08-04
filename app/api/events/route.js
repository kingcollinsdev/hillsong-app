import { NextResponse } from 'next/server';
import events from '@/data/events.json';

export async function GET() {
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  return NextResponse.json(sorted);
}
