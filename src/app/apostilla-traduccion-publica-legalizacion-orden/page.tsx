import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import ApostillaTraduccionLegalizacionOrdenContent from '@/components/pages/ApostillaTraduccionLegalizacionOrden';

export const metadata: Metadata = {
  title:
    'Apostilla, traducción pública y legalización CTPCBA: el orden correcto del trámite',
  description:
    'Orden recomendado por Colegio de Escribanos CABA y Cancillería (TAD): 1) apostillar el ORIGINAL, 2) traducción pública, 3) legalización CTPCBA, 4) apostillar la traducción si el destino lo solicita. Legalización CTPCBA certifica firma y sello; la apostilla de traducciones CTPCBA/CPBA es solo digital (PDF único).',
  alternates: {
    canonical: '/apostilla-traduccion-publica-legalizacion-orden/',
    languages: {
      en: '/apostilla-traduccion-publica-legalizacion-orden',
      es: '/apostilla-traduccion-publica-legalizacion-orden',
    },
  },
  openGraph: {
    title:
      'Apostilla, traducción pública y legalización CTPCBA: el orden correcto del trámite',
    description:
      'Qué certifica el CTPCBA, cómo se apostillan traducciones (PDF único con firma digital) y fechas de corte académicas.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/apostilla-traduccion-publica-legalizacion-orden/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <ApostillaTraduccionLegalizacionOrdenContent />
      </main>
      <Footer />
    </>
  );
}

