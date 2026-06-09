import { NextRequest, NextResponse } from 'next/server';
import { updateUnit, deleteUnit } from '@/features/lembaga/data/lembaga.mutation';

/** PUT /api/lembaga/[lembagaId]/unit/[unitId] — update unit */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; unitId: string }> },
) {
  try {
    const { unitId } = await params;
    const body = await request.json();
    const result = await updateUnit(unitId, {
      nama: body.nama,
      type: body.type,
      alamat: body.alamat,
      kontak: body.kontak,
    });
    if (!result) {
      return NextResponse.json(
        { error: 'Unit tidak ditemukan' },
        { status: 404 },
      );
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error('PUT /api/lembaga/[id]/unit/[unitId] error:', error);
    return NextResponse.json(
      { error: 'Gagal mengupdate unit' },
      { status: 500 },
    );
  }
}

/** DELETE /api/lembaga/[lembagaId]/unit/[unitId] — hapus unit */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; unitId: string }> },
) {
  try {
    const { unitId } = await params;
    const result = await deleteUnit(unitId);
    if (!result) {
      return NextResponse.json(
        { error: 'Unit tidak ditemukan' },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/lembaga/[id]/unit/[unitId] error:', error);
    return NextResponse.json(
      { error: 'Gagal menghapus unit' },
      { status: 500 },
    );
  }
}
