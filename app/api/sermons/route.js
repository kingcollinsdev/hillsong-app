import { NextResponse } from 'next/server';
import sermons from '@/data/sermons.json';

export async function GET() {
  const sorted = [...sermons].sort((a, b) => new Date(b.date) - new Date(a.date));
  return NextResponse.json(sorted);
}
