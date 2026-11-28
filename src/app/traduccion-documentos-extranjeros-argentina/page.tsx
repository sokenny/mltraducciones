import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import TraduccionDocumentosExtranjerosArgentinaContent from '@/components/pages/TraduccionDocumentosExtranjerosArgentina';

export const metadata: Metadata = {
  title: 'Traducción de documentos extranjeros al español para uso en la Argentina',
  description:
    'Apostilla/validación en el país de origen → traducción pública EN→ES en Argentina → legalización CTPCBA cuando el organismo lo exige. Aplicable a partidas, títulos, fallos, constancias y más. Verifique requisitos oficiales.',
  alternates: {
    canonical: '/traduccion-documentos-extranjeros-argentina/',
    languages: {
      en: '/traduccion-documentos-extranjeros-argentina',
      es: '/traduccion-documentos-extranjeros-argentina',
    },
  },
  openGraph: {
    title: 'Traducción de documentos extranjeros al español para uso en la Argentina',
    description:
      'Orden general: apostilla/validación en origen, traducción pública en Argentina y, si corresponde, legalización CTPCBA. Confirmar con el organismo receptor.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-documentos-extranjeros-argentina/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <TraduccionDocumentosExtranjerosArgentinaContent />
      </main>
      <Footer />
    </>
  );
}

