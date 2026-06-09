import { Html, Head, Body, Container, Text, Section } from '@react-email/components';

interface NotificationEmailProps {
  nama: string;
  judul: string;
  isi: string;
  unitNama?: string;
}

export function NotificationEmail({ nama, judul, isi, unitNama }: NotificationEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f4f5' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '32px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '32px' }}>
            <Text style={{ fontSize: '20px', fontWeight: 'bold', color: '#18181b' }}>
              {judul}
            </Text>
            {unitNama && (
              <Text style={{ fontSize: '14px', color: '#a1a1aa', marginTop: '4px' }}>
                {unitNama}
              </Text>
            )}
            <Text style={{ fontSize: '16px', color: '#52525b', marginTop: '16px' }}>
              Assalamu'alaikum {nama},
            </Text>
            <Text style={{ fontSize: '16px', color: '#52525b', marginTop: '8px' }}>
              {isi}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
