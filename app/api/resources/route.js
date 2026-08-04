import { NextResponse } from 'next/server';
import resources from '@/data/resources.json';

// GET /api/resources?category=prayer
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  const filtered = category && category !== 'all'
    ? resources.filter((r) => r.category === category)
    : resources;

  return NextResponse.json(filtered);
}
