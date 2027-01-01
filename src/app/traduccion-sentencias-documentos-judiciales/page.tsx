import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import SentenciasDocumentosJudicialesContent from '@/components/pages/SentenciasDocumentosJudiciales';

export const metadata: Metadata = {
  title:
    'Traducción pública de sentencias y documentos judiciales (inglés ↔ español)',
  description:
    'Traducción pública EN↔ES de sentencias, resoluciones, exhortos, oficios y expedientes: fallos argentinos para el exterior o documentos judiciales extranjeros para uso en Argentina. Legalización CTPCBA a pedido. Cotización gratuita.',
  alternates: {
    canonical: '/traduccion-sentencias-documentos-judiciales/',
    languages: {
      en: '/traduccion-sentencias-documentos-judiciales',
      es: '/traduccion-sentencias-documentos-judiciales',
    },
  },
  openGraph: {
    title:
      'Traducción pública de sentencias y documentos judiciales — EN↔ES',
    description:
      'Sentencias, resoluciones, exhortos, oficios y expedientes. Uso en el exterior o en Argentina. CTPCBA a pedido. Cotización gratuita.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-sentencias-documentos-judiciales/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <SentenciasDocumentosJudicialesContent />
      </main>
      <Footer />
    </>
  );
}
