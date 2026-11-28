import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import TraduccionTituloAnaliticoEstudiarExteriorContent from '@/components/pages/TraduccionTituloAnaliticoEstudiarExterior';

export const metadata: Metadata = {
  title: 'Traducción de título y analítico para estudiar en el exterior',
  description:
    'Cadena completa: legalizaciones educativas previas (según fecha de emisión), apostilla del ORIGINAL, traducción pública EN↔ES, legalización CTPCBA y, si el destino lo pide, apostilla de la traducción (electrónica).',
  alternates: {
    canonical: '/traduccion-titulo-analitico-estudiar-exterior/',
    languages: {
      en: '/traduccion-titulo-analitico-estudiar-exterior',
      es: '/traduccion-titulo-analitico-estudiar-exterior',
    },
  },
  openGraph: {
    title: 'Traducción de título y analítico para estudiar en el exterior',
    description:
      'Legalizaciones educativas previas (cortes oficiales), apostilla, traducción pública EN↔ES, CTPCBA y e‑apostilla si corresponde.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-titulo-analitico-estudiar-exterior/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <TraduccionTituloAnaliticoEstudiarExteriorContent />
      </main>
      <Footer />
    </>
  );
}

