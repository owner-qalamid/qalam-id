'use client';

import { useState } from 'react';
import { Button, Input } from '@qalam/ui';
import { Mail, MessageSquare, User, Send } from 'lucide-react';

export function ContactForm() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [pesan, setPesan] = useState('');
  const [terkirim, setTerkirim] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit — simulasi pengiriman
    console.log('Pesan terkirim:', { nama, email, pesan });
    setTerkirim(true);
    setNama('');
    setEmail('');
    setPesan('');
    setTimeout(() => setTerkirim(false), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {terkirim && (
        <div className="rounded-lg bg-green-50 border border-green-200 text-green-800 px-4 py-3 text-sm">
          ✓ Pesan Anda berhasil dikirim. Kami akan menghubungi Anda segera.
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="nama" className="text-sm font-medium text-gray-700">
          Nama Lengkap
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            id="nama"
            placeholder="Masukkan nama Anda"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="pl-10"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            id="email"
            type="email"
            placeholder="Masukkan email Anda"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="pesan" className="text-sm font-medium text-gray-700">
          Pesan
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <textarea
            id="pesan"
            placeholder="Tulis pesan Anda di sini..."
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            rows={5}
            required
            className="flex w-full rounded-md border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>

      <Button type="submit" className="w-full sm:w-auto gap-2">
        <Send className="h-4 w-4" />
        Kirim Pesan
      </Button>
    </form>
  );
}
