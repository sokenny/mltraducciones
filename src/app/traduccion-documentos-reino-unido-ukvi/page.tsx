import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import DocumentosReinoUnidoUkviContent from '@/components/pages/DocumentosReinoUnidoUkvi';

export const metadata: Metadata = {
  title:
    'Traducción pública al inglés para visas y trámites en Reino Unido (UKVI)',
  description:
    'Documentos argentinos al inglés para visas de estudio, trabajo o familia en el Reino Unido (UKVI / Home Office). Requisitos generales de traducción; verificá siempre la guía oficial. Traducción pública EN↔ES y legalización CTPCBA a pedido. Cotización gratuita.',
  alternates: {
    canonical: '/traduccion-documentos-reino-unido-ukvi/',
    languages: {
      en: '/traduccion-documentos-reino-unido-ukvi',
      es: '/traduccion-documentos-reino-unido-ukvi',
    },
  },
  openGraph: {
    title:
      'Traducción pública al inglés para visas y trámites en Reino Unido (UKVI)',
    description:
      'Visas de estudio, trabajo o familia. Traducción pública EN↔ES; verificá requisitos UKVI/Home Office. Cotización gratuita.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-documentos-reino-unido-ukvi/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <DocumentosReinoUnidoUkviContent />
      </main>
      <Footer />
    </>
  );
}
