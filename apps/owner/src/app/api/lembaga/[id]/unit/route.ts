import { NextRequest, NextResponse } from 'next/server';
import { getLembagaUnits } from '@/features/lembaga/data/lembaga.query';
import { createUnit } from '@/features/lembaga/data/lembaga.mutation';

/** GET /api/lembaga/[lembagaId]/unit — daftar unit per lembaga */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const units = await getLembagaUnits(id);
    return NextResponse.json(units);
  } catch (error) {
    console.error('GET /api/lembaga/[id]/unit error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat daftar unit' },
      { status: 500 },
    );
  }
}

/** POST /api/lembaga/[lembagaId]/unit — buat unit baru */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const result = await createUnit(id, {
      nama: body.nama,
      type: body.type,
      alamat: body.alamat,
      kontak: body.kontak,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('POST /api/lembaga/[id]/unit error:', error);
    return NextResponse.json(
      { error: 'Gagal membuat unit' },
      { status: 500 },
    );
  }
}
