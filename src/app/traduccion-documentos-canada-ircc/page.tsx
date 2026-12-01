import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import CanadaIRCCContent from '@/components/pages/CanadaIRCC';

export const metadata: Metadata = {
  title:
    'Traducción al inglés de documentos argentinos para Canadá (IRCC) — inmigración, estudio y trabajo',
  description:
    'Regla general IRCC: documentación no emitida en inglés o francés debe presentarse con traducción, copia del original y, si el/la traductor/a no está certificado/a por un organismo canadiense, affidavit del traductor. Guía informativa; verifique su checklist. No se ofrecen affidavits, notarizaciones ni certificaciones canadienses.',
  alternates: {
    canonical: '/traduccion-documentos-canada-ircc/',
    languages: {
      en: '/traduccion-documentos-canada-ircc',
      es: '/traduccion-documentos-canada-ircc',
    },
  },
  openGraph: {
    title:
      'Traducción al inglés de documentos argentinos para Canadá (IRCC) — EN',
    description:
      'Traducciones + copia del original y, si no es traductor/a canadiense certificado/a, affidavit del traductor. Verifique requisitos IRCC.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-documentos-canada-ircc/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <CanadaIRCCContent />
      </main>
      <Footer />
    </>
  );
}

