/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const ES = {
  h1: 'Traducción al inglés de documentos argentinos para trámites de inmigración, estudio y trabajo en Canadá (IRCC)',
  intro:
    'Guía práctica para presentar documentación argentina ante Immigration, Refugees and Citizenship Canada (IRCC): estudios, trabajo, residencia, ciudadanía y otros trámites. La traducción pública se realiza con firma y sello de traductora pública matriculada (CTPCBA).',
  ruleTitle: 'Regla general de IRCC (ayuda oficial)',
  ruleBody:
    'Si un documento no está en inglés o francés, debe enviarse junto con: 1) la traducción al inglés o francés; 2) una fotocopia certificada del documento original; y 3) un affidavit (declaración jurada) del traductor si no es traductor/a certificado/a por un organismo provincial/territorial canadiense.',
  neutralNote:
    'Esta guía es informativa. Verifique SIEMPRE los requisitos vigentes de su trámite en IRCC. No se ofrecen affidavits, notarizaciones ni certificaciones canadienses; confirme con IRCC si requiere un affidavit local y ante qué autoridad debe firmarse.',
  sourcesTitle: 'Fuentes oficiales IRCC',
  src1: 'What language should my supporting documents be in?',
  src1Link: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=018',
  src2: 'What is an affidavit for a translation?',
  src2Link: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=040',
  examplesTitle: 'Documentos que suelen pedirse',
  examplesList: [
    'Certificado de antecedentes penales (RNR) para estudio/trabajo/residencia.',
    'Partidas de nacimiento o matrimonio.',
    'Títulos, diplomas, certificados analíticos (transcripts) y programas.',
  ],
  docsTitle: 'Cómo cotizar rápido',
  docsBody:
    'Envíe escaneos nítidos o PDFs del documento completo y de toda legalización/apostilla previa que corresponda. Indique el programa de IRCC y si el organismo pide legalización del CTPCBA sobre la firma y el sello de la traductora.',
  rnrLinkText: 'Guía: traducción pública de antecedentes penales (RNR)',
  rnrLinkHref: '/traduccion-antecedentes-penales',
  pricingHint:
    'Los documentos extensos (p. ej., programas de materias) impactan en el número de fojas. Vea factores de precio aquí.',
  pricingLinkText: '¿Cuánto cuesta una traducción pública?',
  pricingLinkHref: '/cuanto-cuesta-traduccion-publica',
  disclaimer:
    'IRCC puede actualizar sus lineamientos. Confirme los detalles de su checklist antes de encargar traducciones. No se garantiza aceptación por ninguna autoridad.',
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná “Documentos Personales” o “Académicos”.',
  crossTitle: 'También puede interesarle',
  crossA: 'Traducción pública de título universitario y analítico — EN↔ES',
  crossALink: '/traduccion-titulo-universitario-analitico',
  crossB: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossBLink: '/traduccion-publica-legalizacion-ctpcba',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'English translations of Argentine documents for Canada (IRCC) — immigration, study and work',
  intro:
    'Practical guide for filing Argentine documents with Immigration, Refugees and Citizenship Canada (IRCC): study, work, residence, citizenship and other procedures. Translations are performed by a licensed sworn translator (CTPCBA).',
  ruleTitle: 'IRCC general rule (official help centre)',
  ruleBody:
    'If a document is not in English or French, submit it with: 1) the English or French translation; 2) a certified photocopy of the original; and 3) an affidavit (sworn statement) from the translator if they are not certified by a Canadian provincial/territorial body.',
  neutralNote:
    'This page is informational. ALWAYS verify current requirements for your application with IRCC. Affidavits, notarizations and Canadian certifications are not provided; confirm with IRCC whether a local affidavit is needed and before which authority it must be sworn.',
  sourcesTitle: 'IRCC official sources',
  src1: 'What language should my supporting documents be in?',
  src1Link: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=018',
  src2: 'What is an affidavit for a translation?',
  src2Link: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=040',
  examplesTitle: 'Commonly requested documents',
  examplesList: [
    'Criminal record certificate (RNR) for study/work/residence.',
    'Birth or marriage certificates.',
    'Degrees, diplomas, transcripts and syllabi.',
  ],
  docsTitle: 'How to get a fast quote',
  docsBody:
    'Please send clear scans or PDFs of the full document and any prior legalization/apostille that applies. Indicate your IRCC program and whether the recipient requires CTPCBA legalization of my signature and seal.',
  rnrLinkText: 'Guide: sworn translation of criminal record certificates (RNR)',
  rnrLinkHref: '/traduccion-antecedentes-penales',
  pricingHint:
    'Long documents (e.g., course syllabi) increase page count. See pricing factors here.',
  pricingLinkText: 'How much does a sworn translation cost?',
  pricingLinkHref: '/cuanto-cuesta-traduccion-publica',
  disclaimer:
    'IRCC guidelines may change. Confirm your checklist details before ordering translations. Acceptance by any authority is not guaranteed.',
  cta: 'Request a free quote',
  ctaHint: 'In the form, select “Personal” or “Academic Documents”.',
  crossTitle: 'You may also like',
  crossA: 'Sworn translation of university degrees and transcripts — EN↔ES',
  crossALink: '/traduccion-titulo-universitario-analitico',
  crossB: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossBLink: '/traduccion-publica-legalizacion-ctpcba',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function CanadaIRCCContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;

  const jsonLd = useMemo(() => {
    const url = 'https://www.ml-traducciones.com/traduccion-documentos-canada-ircc';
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

      <h2 className="heading-3 mt-10">{t.ruleTitle}</h2>
      <p className="text-gray-700 whitespace-pre-line">{t.ruleBody}</p>
      <p className="text-gray-700 mt-2">
        {language === 'en' ? 'Sources:' : 'Fuentes:'}{' '}
        <a
          href={t.src1Link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sunflower-700 underline"
        >
          {t.src1}
        </a>{' '}
        ·{' '}
        <a
          href={t.src2Link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sunflower-700 underline"
        >
          {t.src2}
        </a>
      </p>
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-4">
        <p className="text-gray-800 text-sm">{t.neutralNote}</p>
      </div>

      <h2 className="heading-3 mt-10">{t.examplesTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.examplesList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-gray-700 mt-2">
        <Link href={t.rnrLinkHref} className="text-sunflower-700 underline">
          {t.rnrLinkText}
        </Link>
        {' · '}
        <Link href={t.pricingLinkHref} className="text-sunflower-700 underline">
          {t.pricingLinkText}
        </Link>
      </p>

      <h2 className="heading-3 mt-10">{t.docsTitle}</h2>
      <p className="text-gray-700">{t.docsBody}</p>

      <div className="mt-10">
        <a href="/#contact" className="btn-primary">
          {t.cta}
        </a>
        <p className="text-sm text-gray-600 mt-2">{t.ctaHint}</p>
      </div>

      <hr className="my-10" />
      <h3 className="heading-4 mb-4">{t.crossTitle}</h3>
      <ul className="list-disc pl-6">
        <li>
          <Link className="text-sunflower-700 underline" href={t.crossALink}>
            {t.crossA}
          </Link>
        </li>
        <li>
          <Link className="text-sunflower-700 underline" href={t.crossBLink}>
            {t.crossB}
          </Link>
        </li>
      </ul>
    </article>
  );
}

