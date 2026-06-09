'use client';

import { Badge, cn } from '@qalam/ui';

const tierStyles: Record<string, string> = {
  starter: 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200',
  premium: 'bg-yellow-50 text-yellow-800 border-yellow-400 hover:bg-yellow-100',
};

const tierLabels: Record<string, string> = {
  starter: 'Starter',
  premium: 'Premium',
};

interface LembagaTierBadgeProps {
  tier: 'starter' | 'premium';
  className?: string;
}

export function LembagaTierBadge({ tier, className }: LembagaTierBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(tierStyles[tier] || tierStyles.starter, className)}
    >
      {tierLabels[tier] || tier}
    </Badge>
  );
}
