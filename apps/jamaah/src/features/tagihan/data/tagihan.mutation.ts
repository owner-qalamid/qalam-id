import { db } from '@qalam/database';
import { eq, and } from 'drizzle-orm';
import { tagihan, pembayaran } from '@qalam/database';
import type { CreatePembayaranData, UpdatePembayaranData } from './tagihan.types';

export async function createPembayaran(data: CreatePembayaranData) {
  // Insert the payment record
  const [pembayaranBaru] = await db
    .insert(pembayaran)
    .values({
      tagihanId: data.tagihanId,
      tanggal: data.tanggal,
      jumlah: data.jumlah,
      metode: data.metode,
      buktiUrl: data.buktiUrl ?? null,
    })
    .returning();

  // Check total paid vs tagihan amount
  const tagihanData = await db
    .select()
    .from(tagihan)
    .where(eq(tagihan.id, data.tagihanId))
    .limit(1);

  if (tagihanData.length > 0) {
    const paymentRows = await db
      .select()
      .from(pembayaran)
      .where(eq(pembayaran.tagihanId, data.tagihanId));

    const totalPaid = paymentRows.reduce((s, p) => s + p.jumlah, 0);
    const totalTagihan = tagihanData[0].jumlah;

    // Auto-update status
    let newStatus: string;
    if (totalPaid >= totalTagihan) {
      newStatus = 'lunas';
    } else if (totalPaid > 0) {
      newStatus = 'cicil';
    } else {
      newStatus = 'belum_lunas';
    }

    await db
      .update(tagihan)
      .set({ status: newStatus, updatedAt: new Date() })
      .where(eq(tagihan.id, data.tagihanId));
  }

  return pembayaranBaru;
}

export async function updatePembayaran(data: UpdatePembayaranData) {
  const updateData: Record<string, unknown> = {};
  if (data.tanggal !== undefined) updateData.tanggal = data.tanggal;
  if (data.jumlah !== undefined) updateData.jumlah = data.jumlah;
  if (data.metode !== undefined) updateData.metode = data.metode;
  if (data.buktiUrl !== undefined) updateData.buktiUrl = data.buktiUrl;

  const [updated] = await db
    .update(pembayaran)
    .set(updateData)
    .where(eq(pembayaran.id, data.id))
    .returning();

  return updated;
}
