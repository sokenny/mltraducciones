import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import WorkAndHolidayAustraliaContent from '@/components/pages/WorkAndHolidayAustralia';

export const metadata: Metadata = {
  title:
    'Traducción pública de documentos para Work and Holiday Australia (subclass 462) — inglés ↔ español',
  description:
    'Cómo presentar documentos argentinos que no están en inglés: traducción al inglés. Si la traducción se hace en Australia, debe ser por traductor acreditado por NAATI; si se hace en Argentina, puede ser por traductor/a público/a. Verifique requisitos con Home Affairs/Embajada. Incluye guía sobre RNR (antecedentes penales) y otros documentos frecuentes.',
  alternates: {
    canonical: '/traduccion-documentos-work-and-holiday-australia/',
    languages: {
      en: '/traduccion-documentos-work-and-holiday-australia',
      es: '/traduccion-documentos-work-and-holiday-australia',
    },
  },
  openGraph: {
    title:
      'Traducción pública para Work and Holiday Australia (subclass 462) — EN↔ES',
    description:
      'Documentos no emitidos en inglés: traducción al inglés. NAATI en Australia; traductor público en Argentina. Verifique requisitos oficiales.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-documentos-work-and-holiday-australia/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <WorkAndHolidayAustraliaContent />
      </main>
      <Footer />
    </>
  );
}

