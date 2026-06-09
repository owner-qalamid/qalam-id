'use client';

import PendaftaranForm from '@/features/pendaftaran/ui/pendaftaran-form';

export default function DaftarPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Qalam.id</h1>
          <p className="text-gray-600 mt-1">
            Form Pendaftaran Calon Siswa Baru
          </p>
        </div>
        <PendaftaranForm />
      </div>
    </div>
  );
}
