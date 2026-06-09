export interface TenantInfo {
  lembagaId: string;
  subdomain: string;
  domainCustom?: string;
}

export async function resolveTenant(hostname: string): Promise<TenantInfo | null> {
  const baseDomain = process.env.NEXT_PUBLIC_BASE_DOMAIN || 'qalam.id';

  // 1. Check custom domain
  // TODO: Query DB for custom_domain match

  // 2. Check subdomain
  if (hostname.endsWith(`.${baseDomain}`)) {
    const subdomain = hostname.replace(`.${baseDomain}`, '');
    // TODO: Query DB for subdomain match
    return {
      lembagaId: '', // placeholder
      subdomain,
    };
  }

  return null;
}
