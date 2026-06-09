import { NextRequest, NextResponse } from 'next/server';
import { getLembagaById } from '@/features/lembaga/data/lembaga.query';
import { updateLembaga, deleteLembaga } from '@/features/lembaga/data/lembaga.mutation';

/** GET /api/lembaga/[id] — detail lembaga */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const lembaga = await getLembagaById(id);
    if (!lembaga) {
      return NextResponse.json(
        { error: 'Lembaga tidak ditemukan' },
        { status: 404 },
      );
    }
    return NextResponse.json(lembaga);
  } catch (error) {
    console.error('GET /api/lembaga/[id] error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat detail lembaga' },
      { status: 500 },
    );
  }
}

/** PUT /api/lembaga/[id] — update lembaga */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const result = await updateLembaga(id, {
      nama: body.nama,
      subdomain: body.subdomain,
      alamat: body.alamat,
      kontak: body.kontak,
    });
    if (!result) {
      return NextResponse.json(
        { error: 'Lembaga tidak ditemukan' },
        { status: 404 },
      );
    }
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('PUT /api/lembaga/[id] error:', error);
    if (error?.code === '23505') {
      return NextResponse.json(
        { error: 'Subdomain sudah digunakan.' },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: 'Gagal mengupdate lembaga' },
      { status: 500 },
    );
  }
}

/** DELETE /api/lembaga/[id] — hapus lembaga */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const result = await deleteLembaga(id);
    if (!result) {
      return NextResponse.json(
        { error: 'Lembaga tidak ditemukan' },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/lembaga/[id] error:', error);
    return NextResponse.json(
      { error: 'Gagal menghapus lembaga' },
      { status: 500 },
    );
  }
}
