/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const ES = {
  h1: 'Traducción pública de programas de materias, plan de estudios y contenidos mínimos (ES→EN)',
  intro:
    'Traducción pública al inglés de programas de materias, planes de estudio y contenidos mínimos emitidos en la Argentina para convalidaciones en el exterior, posgrados, universidades, traslados y evaluaciones de credenciales (p. ej., médicas/ingenieriles). Trabajo con firma y sello de traductora pública matriculada (CTPCBA).',
  whyLongTitle: '¿Por qué estos documentos son extensos?',
  whyLongBody:
    'Los programas y planes suelen detallar objetivos, contenidos, bibliografía, horas y correlatividades. Esto implica muchas páginas (fojas) y puede incluir anexos. Por eso, el costo final depende del volumen real a traducir.',
  pricingTitle: 'Cómo se cotiza y cómo reducir el volumen',
  pricingList: [
    'La cotización suele ser por foja. Envíe archivos completos (o enlaces oficiales) para presupuestar con precisión.',
    'Consulte a la institución receptora qué programas específicos son necesarios. Muchas veces NO se requieren todos.',
    'Aporte una lista priorizada para traducir solo lo indispensable según su checklist.',
  ],
  pricingLinkText: 'Ver factores de precio: ¿Cuánto cuesta una traducción pública?',
  pricingLinkHref: '/cuanto-cuesta-traduccion-publica',
  relationTitle: 'Relación con título/analítico y legalización CTPCBA',
  relationBody:
    'Los programas suelen pedirse junto con el título, diploma y/o certificado analítico. La legalización del CTPCBA certifica la firma y el sello de la traductora pública (no el contenido). Verifique con la universidad/organismo si la solicita.',
  crossA: 'Traducción pública de título universitario y certificado analítico',
  crossALink: '/traduccion-titulo-universitario-analitico',
  crossB: 'Convalidación/revalidación: traducción al español de título extranjero',
  crossBLink: '/traduccion-convalidacion-titulo-extranjero',
  crossC: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossCLink: '/traduccion-publica-legalizacion-ctpcba',
  docsTitle: 'Formato de envío para cotización',
  docsBody:
    'Envíe PDFs/escaneos legibles completos (portadas, índices y anexos). Si son documentos digitales con firma o validación electrónica, incluya la página de verificación.',
  disclaimer:
    'Confirme SIEMPRE con la institución receptora qué documentos exactos requiere y en qué formato. No se publican precios ni plazos; no se prometen aceptaciones.',
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná “Documentos Académicos”.',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Sworn translation of course syllabi, curriculum plans and minimum contents (ES→EN)',
  intro:
    'Sworn translations into English of Argentine course syllabi, curriculum plans and minimum contents for recognition abroad, graduate programs, university transfers and credential evaluations (e.g., medical/engineering). Performed by a licensed sworn translator (CTPCBA).',
  whyLongTitle: 'Why are these documents long?',
  whyLongBody:
    'Syllabi and plans typically include objectives, topics, bibliography, contact hours and prerequisites, often across many pages with annexes. Total cost depends on the actual volume to translate.',
  pricingTitle: 'How quotes work and how to reduce volume',
  pricingList: [
    'Quotes are typically per page. Send full files (or official links) for an accurate estimate.',
    'Ask the receiving institution which specific syllabi are required. Often NOT all of them are needed.',
    'Provide a prioritized list so only what is strictly necessary is translated according to your checklist.',
  ],
  pricingLinkText: 'See pricing factors: How much does a sworn translation cost?',
  pricingLinkHref: '/cuanto-cuesta-traduccion-publica',
  relationTitle: 'Relation to degrees/transcripts and CTPCBA legalization',
  relationBody:
    'Syllabi are often requested alongside the degree/diploma and/or academic transcript. CTPCBA legalization certifies the translator’s signature and seal (not the content). Check with the university/body if they require it.',
  crossA: 'Sworn translation of university degrees and transcripts',
  crossALink: '/traduccion-titulo-universitario-analitico',
  crossB: 'Recognition in Argentina: Spanish sworn translation of foreign degrees',
  crossBLink: '/traduccion-convalidacion-titulo-extranjero',
  crossC: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossCLink: '/traduccion-publica-legalizacion-ctpcba',
  docsTitle: 'File format for quotes',
  docsBody:
    'Send complete, readable PDFs/scans (covers, indexes and annexes). If they are digital documents with electronic signature/validation, include the verification page.',
  disclaimer:
    'ALWAYS confirm with the recipient exactly which documents and format are required. No prices or timelines are published; acceptance is not guaranteed.',
  cta: 'Request a free quote',
  ctaHint: 'In the form, select “Academic Documents”.',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function ProgramasMateriasPlanEstudiosContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;

  const jsonLd = useMemo(() => {
    const url =
      'https://www.ml-traducciones.com/traduccion-programas-materias-plan-estudios';
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: t.h1,
      inLanguage: language,
      author: {
        '@type': 'Person',
        name: t.metaAuthor,
      },
      publisher: {
        '@type': 'Organization',
        name: 'María E. Lo Bianco',
      },
      mainEntityOfPage: url,
      url,
    };
  }, [language, t]);

  return (
    <article className="container-width px-4 sm:px-6 lg:px-8 prose max-w-3xl prose-slate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-6 text-sm">
        <Link href="/" className="text-gray-500 hover:text-gray-900">
          {language === 'en' ? 'Home' : 'Inicio'}
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link href="/blog" className="text-gray-500 hover:text-gray-900">
          {t.breadcrumbBlog}
        </Link>
      </nav>

      <h1 className="heading-1 mb-4">{t.h1}</h1>
      <p className="text-lg text-gray-700 mb-6">{t.intro}</p>

      <h2 className="heading-3 mt-10">{t.whyLongTitle}</h2>
      <p className="text-gray-700">{t.whyLongBody}</p>

      <h2 className="heading-3 mt-10">{t.pricingTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.pricingList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-gray-700 mt-2">
        <Link href={t.pricingLinkHref} className="text-sunflower-700 underline">
          {t.pricingLinkText}
        </Link>
      </p>

      <h2 className="heading-3 mt-10">{t.relationTitle}</h2>
      <p className="text-gray-700">{t.relationBody}</p>
      <ul className="list-disc pl-6 text-gray-700">
        <li>
          <Link href={t.crossALink} className="text-sunflower-700 underline">
            {t.crossA}
          </Link>
        </li>
        <li>
          <Link href={t.crossBLink} className="text-sunflower-700 underline">
            {t.crossB}
          </Link>
        </li>
        <li>
          <Link href={t.crossCLink} className="text-sunflower-700 underline">
            {t.crossC}
          </Link>
        </li>
      </ul>

      <h2 className="heading-3 mt-10">{t.docsTitle}</h2>
      <p className="text-gray-700">{t.docsBody}</p>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-6">
        <p className="text-gray-800 text-sm">{t.disclaimer}</p>
      </div>

      <div className="mt-10">
        <a href="/#contact" className="btn-primary">
          {t.cta}
        </a>
        <p className="text-sm text-gray-600 mt-2">{t.ctaHint}</p>
      </div>
    </article>
  );
}

