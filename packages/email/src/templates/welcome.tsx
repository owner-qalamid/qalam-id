import { Html, Head, Body, Container, Text, Button, Section } from '@react-email/components';

interface WelcomeEmailProps {
  nama: string;
  lembagaNama: string;
  loginUrl: string;
}

export function WelcomeEmail({ nama, lembagaNama, loginUrl }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f4f5' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '32px' }}>
          <Section style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '32px' }}>
            <Text style={{ fontSize: '24px', fontWeight: 'bold', color: '#18181b' }}>
              Selamat Datang di Qalam.id! 🕌
            </Text>
            <Text style={{ fontSize: '16px', color: '#52525b', marginTop: '16px' }}>
              Assalamu'alaikum {nama},
            </Text>
            <Text style={{ fontSize: '16px', color: '#52525b', marginTop: '8px' }}>
              Anda telah terdaftar di {lembagaNama} melalui platform Qalam.id.
              Klik tombol di bawah untuk masuk ke dashboard Anda.
            </Text>
            <Button
              href={loginUrl}
              style={{
                backgroundColor: '#16a34a',
                color: '#ffffff',
                padding: '12px 24px',
                borderRadius: '6px',
                textDecoration: 'none',
                display: 'inline-block',
                marginTop: '24px',
              }}
            >
              Masuk ke Dashboard
            </Button>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
