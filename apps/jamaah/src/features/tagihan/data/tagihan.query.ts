import { db } from '@qalam/database';
import { and, eq, inArray, sql, sum, count } from 'drizzle-orm';
import { tagihan, pembayaran, ortuSiswa, siswa } from '@qalam/database';
import type {
  TagihanListItem,
  TagihanDetail,
  PembayaranItem,
  TagihanStats,
} from './tagihan.types';

const BULAN_NAMES = [
  '', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function namaBulan(bulan: number): string {
  return BULAN_NAMES[bulan] || '';
}

export async function getTagihanByOrtu(ortuUserId: string): Promise<TagihanListItem[]> {
  // Get all siswa IDs for this ortu
  const siswaRows = await db
    .select({ id: ortuSiswa.siswaId })
    .from(ortuSiswa)
    .where(eq(ortuSiswa.ortuUserId, ortuUserId));

  if (siswaRows.length === 0) return [];

  const siswaIds = siswaRows.map((r) => r.id);

  // Get all tagihan for these siswa
  const tagihanRows = await db
    .select({
      id: tagihan.id,
      siswaId: tagihan.siswaId,
      siswaNama: siswa.nama,
      bulan: tagihan.bulan,
      tahun: tagihan.tahun,
      jumlah: tagihan.jumlah,
      status: tagihan.status,
      jenis: tagihan.jenis,
    })
    .from(tagihan)
    .innerJoin(siswa, eq(tagihan.siswaId, siswa.id))
    .where(inArray(tagihan.siswaId, siswaIds))
    .orderBy(tagihan.tahun, tagihan.bulan);

  // Calculate total paid per tagihan
  const tagihanIds = tagihanRows.map((t) => t.id);
  let paidMap = new Map<string, number>();

  if (tagihanIds.length > 0) {
    const paymentRows = await db
      .select({
        tagihanId: pembayaran.tagihanId,
        totalPaid: sum(pembayaran.jumlah).mapWith(Number),
      })
      .from(pembayaran)
      .where(inArray(pembayaran.tagihanId, tagihanIds))
      .groupBy(pembayaran.tagihanId);

    paidMap = new Map(
      paymentRows.map((p) => [p.tagihanId, p.totalPaid]),
    );
  }

  return tagihanRows.map((t) => ({
    ...t,
    sisa: t.jumlah - (paidMap.get(t.id) ?? 0),
  })) as TagihanListItem[];
}

export async function getTagihanById(tagihanId: string): Promise<TagihanDetail | null> {
  const rows = await db
    .select({
      id: tagihan.id,
      siswaId: tagihan.siswaId,
      siswaNama: siswa.nama,
      bulan: tagihan.bulan,
      tahun: tagihan.tahun,
      jumlah: tagihan.jumlah,
      status: tagihan.status,
      jenis: tagihan.jenis,
    })
    .from(tagihan)
    .innerJoin(siswa, eq(tagihan.siswaId, siswa.id))
    .where(eq(tagihan.id, tagihanId))
    .limit(1);

  if (rows.length === 0) return null;

  const t = rows[0];

  const pembayaranRows = await db
    .select()
    .from(pembayaran)
    .where(eq(pembayaran.tagihanId, tagihanId))
    .orderBy(pembayaran.tanggal);

  const totalPaid = pembayaranRows.reduce((sum, p) => sum + p.jumlah, 0);

  return {
    id: t.id,
    siswaId: t.siswaId,
    siswaNama: t.siswaNama,
    bulan: t.bulan,
    tahun: t.tahun,
    jumlah: t.jumlah,
    status: t.status as 'belum_lunas' | 'lunas' | 'cicil',
    jenis: t.jenis,
    sisa: t.jumlah - totalPaid,
    pembayaran: pembayaranRows,
  };
}

export async function getTagihanStats(ortuUserId: string): Promise<TagihanStats> {
  const siswaRows = await db
    .select({ id: ortuSiswa.siswaId })
    .from(ortuSiswa)
    .where(eq(ortuSiswa.ortuUserId, ortuUserId));

  if (siswaRows.length === 0) {
    return { totalTagihan: 0, totalTerbayar: 0, sisa: 0, countLunas: 0, countPending: 0 };
  }

  const siswaIds = siswaRows.map((r) => r.id);

  const statsRows = await db
    .select({
      totalTagihan: sum(tagihan.jumlah).mapWith(Number),
      countLunas: sql<number>`COUNT(*) FILTER (WHERE ${tagihan.status} = 'lunas')`.mapWith(Number),
      countPending: sql<number>`COUNT(*) FILTER (WHERE ${tagihan.status} != 'lunas')`.mapWith(Number),
    })
    .from(tagihan)
    .where(inArray(tagihan.siswaId, siswaIds));

  const s = statsRows[0];
  const totalTagihan = s?.totalTagihan ?? 0;

  // Total yang sudah dibayar
  const tagihanIds = await db
    .select({ id: tagihan.id })
    .from(tagihan)
    .where(inArray(tagihan.siswaId, siswaIds));

  let totalTerbayar = 0;
  if (tagihanIds.length > 0) {
    const paid = await db
      .select({ total: sum(pembayaran.jumlah).mapWith(Number) })
      .from(pembayaran)
      .where(inArray(pembayaran.tagihanId, tagihanIds.map((t) => t.id)));

    totalTerbayar = paid[0]?.total ?? 0;
  }

  return {
    totalTagihan,
    totalTerbayar,
    sisa: totalTagihan - totalTerbayar,
    countLunas: s?.countLunas ?? 0,
    countPending: s?.countPending ?? 0,
  };
}
