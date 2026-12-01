import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import ProgramasMateriasPlanEstudiosContent from '@/components/pages/ProgramasMateriasPlanEstudios';

export const metadata: Metadata = {
  title:
    'Traducción pública de programas de materias, plan de estudios y contenidos mínimos (ES→EN)',
  description:
    'Convalidaciones, posgrados, traslados y evaluaciones de credenciales. Documentos extensos: el costo depende del volumen (fojas). Sugerencias para reducir páginas: traducir solo lo que exige la institución. Relación con título/analítico y legalización CTPCBA. Cotización sin cargo.',
  alternates: {
    canonical: '/traduccion-programas-materias-plan-estudios/',
    languages: {
      en: '/traduccion-programas-materias-plan-estudios',
      es: '/traduccion-programas-materias-plan-estudios',
    },
  },
  openGraph: {
    title:
      'Traducción pública de programas de materias y plan de estudios (ES→EN)',
    description:
      'Syllabi y planes son extensos: cotización por foja y consejos para reducir volumen. Vínculo con título/analítico y CTPCBA.',
    type: 'article',
    locale: 'es_AR',
    url: 'https://www.ml-traducciones.com/traduccion-programas-materias-plan-estudios/',
    images: ['/favicon.svg'],
  },
};

export const dynamic = 'error'; // ensure static

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-28">
        <ProgramasMateriasPlanEstudiosContent />
      </main>
      <Footer />
    </>
  );
}

