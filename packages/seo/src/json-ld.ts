import { APP_URL } from '@qalam/utils';

export function buildOrganizationSchema(data: {
  name: string;
  url?: string;
  logo?: string;
  description?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.name,
    url: data.url || APP_URL,
    logo: data.logo,
    description: data.description,
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Qalam.id',
    url: APP_URL,
    description: 'Platform administrasi digital untuk lembaga pendidikan Indonesia',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${APP_URL}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildEducationalOrganizationSchema(data: {
  name: string;
  address?: string;
  phone?: string;
  email?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: data.name,
    address: data.address ? { '@type': 'PostalAddress', streetAddress: data.address } : undefined,
    telephone: data.phone,
    email: data.email,
  };
}
