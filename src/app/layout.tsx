import type { Metadata } from 'next';
import { Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/i18n/LanguageContext';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ml-traducciones.com'),
  title: 'Traductora Pública de Inglés en Buenos Aires | CTPCBA | María E. Lo Bianco',
  description:
    'Servicios profesionales de traducción pública Inglés-Español (EN↔ES) en Buenos Aires. Matriculada en el CTPCBA. Documentos legales, societarios, académicos y personales. | Professional sworn EN↔ES translations.',
  keywords: 'sworn translator, traductora pública, translation services, servicios de traducción, English Spanish, inglés español, CTPCBA, Buenos Aires, Argentina, legal translation, traducción legal',
  authors: [{ name: 'María E. Lo Bianco' }],
  openGraph: {
    title: 'Traductora Pública de Inglés en Buenos Aires | CTPCBA',
    description: 'Traducción pública EN↔ES. Matriculada en el CTPCBA.',
    locale: 'es_AR',
    alternateLocale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
    languages: {
      'en': '/',
      'es': '/',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${outfit.variable} ${playfair.variable}`}>
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-KDQEHHVPYJ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-KDQEHHVPYJ');
            `,
          }}
        />
        {/* End Google tag */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#FFE500" />
      </head>
      <body className="font-sans bg-white text-gray-900">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
