import { NextRequest, NextResponse } from 'next/server';
import { updateLembagaTier } from '@/features/lembaga/data/lembaga.mutation';

/** PATCH /api/lembaga/[id]/tier — ubah tier lembaga */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const tier = body.tier as 'starter' | 'premium';

    if (!['starter', 'premium'].includes(tier)) {
      return NextResponse.json(
        { error: 'Tier tidak valid. Pilihan: starter, premium' },
        { status: 400 },
      );
    }

    const result = await updateLembagaTier(id, tier);
    if (!result) {
      return NextResponse.json(
        { error: 'Lembaga tidak ditemukan' },
        { status: 404 },
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('PATCH /api/lembaga/[id]/tier error:', error);
    return NextResponse.json(
      { error: 'Gagal mengubah tier lembaga' },
      { status: 500 },
    );
  }
}
