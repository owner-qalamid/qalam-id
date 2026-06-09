import { NextRequest, NextResponse } from 'next/server';
import { getLembagaList } from '@/features/lembaga/data/lembaga.query';
import { createLembaga } from '@/features/lembaga/data/lembaga.mutation';

/** GET /api/lembaga — daftar lembaga (search, pagination, filter) */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filter = {
      search: searchParams.get('search') || undefined,
      tier: (searchParams.get('tier') || undefined) as 'starter' | 'premium' | undefined,
      page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
      limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : 10,
      sortBy: (searchParams.get('sortBy') || undefined) as any,
      sortDir: (searchParams.get('sortDir') || undefined) as 'asc' | 'desc',
    };

    const result = await getLembagaList(filter);
    return NextResponse.json(result);
  } catch (error) {
    console.error('GET /api/lembaga error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat daftar lembaga' },
      { status: 500 },
    );
  }
}

/** POST /api/lembaga — buat lembaga baru */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await createLembaga({
      nama: body.nama,
      subdomain: body.subdomain,
      alamat: body.alamat,
      kontak: body.kontak,
      tier: body.tier,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/lembaga error:', error);
    // Cek unique constraint violation
    if (error?.message?.includes('unique') || error?.code === '23505') {
      return NextResponse.json(
        { error: 'Subdomain sudah digunakan. Silakan pilih subdomain lain.' },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: 'Gagal membuat lembaga' },
      { status: 500 },
    );
  }
}
