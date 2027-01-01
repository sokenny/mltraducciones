import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import DocumentosEstadosUnidosUscisContent from '@/components/pages/DocumentosEstadosUnidosUscis';

export const metadata: Metadata = {
  title:
    'Traducción pública al inglés para trámites en EE.UU. (USCIS / visas / green card)',
  description:
    'Documentos argentinos al inglés para USCIS, visas y green card: partidas, antecedentes penales, títulos y sentencias. Diferencia entre certified translation de USCIS y traducción pública argentina con legalización CTPCBA. Apostilla del ORIGINAL a cargo del cliente. Cotización gratuita.',
  alternates: {
    canonical: '/traduccion-documentos-estados-unidos-uscis/',
    languages: {
      en: '/traduccion-documentos-estados-unidos-uscis',
      es: '/traduccion-documentos-estados-unidos-uscis',
    },
  },
  openGraph: {
    title:
      'Traducción pública al inglés para trámites en EE.UU. (USCIS / visas / green card)',
    description:
      'Partidas, antecedentes, títulos y sentencias. Certified translation USCIS vs traducción pública CTPCBA. Apostilla a cargo del cliente. Cotización gratuita.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-documentos-estados-unidos-uscis/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <DocumentosEstadosUnidosUscisContent />
      </main>
      <Footer />
    </>
  );
}
