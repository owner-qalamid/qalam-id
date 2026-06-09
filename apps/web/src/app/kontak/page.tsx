import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@qalam/ui';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Kontak — Qalam.id',
  description:
    'Hubungi Qalam.id untuk informasi pendaftaran, kerja sama, atau pertanyaan seputar platform pendidikan multi-tenant untuk lembaga Islam di Indonesia.',
};

const JAM_OPERASIONAL = [
  { hari: 'Senin — Kamis', jam: '08.00 — 16.00 WIB' },
  { hari: 'Jumat', jam: '08.00 — 15.00 WIB' },
  { hari: 'Sabtu', jam: '08.00 — 13.00 WIB' },
  { hari: 'Minggu & Hari Libur', jam: 'Tutup' },
];

export default function KontakPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-700 to-sky-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Kontak Kami</h1>
          <p className="mt-3 max-w-2xl text-sky-100 text-lg">
            Silakan hubungi kami melalui informasi di bawah ini atau kirim pesan langsung melalui form kontak.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Informasi Kontak */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-sky-600" />
                  Alamat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  Jl. Pendidikan Islam No. 123
                  <br />
                  Kelurahan Ciputat, Kecamatan Ciputat
                  <br />
                  Kota Tangerang Selatan, Banten 15411
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Phone className="h-5 w-5 text-sky-600" />
                  Telepon
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-gray-700">
                  <li>
                    <a href="tel:+62211234567" className="hover:text-sky-600 transition-colors">
                      (021) 1234 567
                    </a>
                  </li>
                  <li>
                    <a href="tel:+6281212345678" className="hover:text-sky-600 transition-colors">
                      0812 1234 5678 (WhatsApp)
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Mail className="h-5 w-5 text-sky-600" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href="mailto:info@qalam.id"
                  className="text-gray-700 hover:text-sky-600 transition-colors"
                >
                  info@qalam.id
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-sky-600" />
                  Jam Operasional
                </CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full text-sm text-gray-700">
                  <tbody>
                    {JAM_OPERASIONAL.map((item) => (
                      <tr key={item.hari} className="border-b border-gray-100 last:border-0">
                        <td className="py-2 font-medium">{item.hari}</td>
                        <td className="py-2 text-right">{item.jam}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          {/* Form Kontak */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kirim Pesan</CardTitle>
                <p className="text-sm text-gray-500">
                  Isi form di bawah ini dan kami akan merespon secepatnya.
                </p>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Maps Placeholder */}
        <div className="mt-10">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="h-5 w-5 text-sky-600" />
                Lokasi Kami
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex aspect-[21/9] items-center justify-center rounded-lg bg-gray-200">
                <div className="text-center">
                  <MapPin className="mx-auto h-10 w-10 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">Peta lokasi akan ditampilkan di sini</p>
                  <p className="text-xs text-gray-400">Jl. Pendidikan Islam No. 123, Tangerang Selatan</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
