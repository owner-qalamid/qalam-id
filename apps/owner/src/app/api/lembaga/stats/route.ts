import { NextRequest, NextResponse } from 'next/server';
import { getLembagaStats } from '@/features/lembaga/data/lembaga.query';

/** GET /api/lembaga/stats — statistik lembaga */
export async function GET() {
  try {
    const stats = await getLembagaStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('GET /api/lembaga/stats error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat statistik lembaga' },
      { status: 500 },
    );
  }
}
