'use client';

import { Card, CardContent, Button } from '@qalam/ui';
import { LogOut, Info } from 'lucide-react';

interface ProfileActionsProps {
  onLogout: () => void;
  isLoggingOut?: boolean;
}

export default function ProfileActions({ onLogout, isLoggingOut }: ProfileActionsProps) {
  return (
    <Card>
      <CardContent className="py-4 space-y-4">
        {/* Logout */}
        <Button
          onClick={onLogout}
          disabled={isLoggingOut}
          variant="outline"
          className="w-full flex items-center justify-center gap-2 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
        >
          <LogOut className="h-4 w-4" />
          {isLoggingOut ? 'Keluar...' : 'Keluar'}
        </Button>

        {/* App Info */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
          <Info className="h-3 w-3" />
          <span>Qalam.id v0.1.0 — Jamaah</span>
        </div>
      </CardContent>
    </Card>
  );
}
