/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const ES = {
  h1: 'Traducción pública de documentos para Work and Holiday Australia (subclass 462) — inglés ↔ español',
  intro:
    'Guía para traducir al inglés documentación argentina para la visa Work and Holiday (subclass 462). El certificado de antecedentes penales (RNR) suele ser el documento principal; también pueden requerirse partidas (nacimiento/matrimonio) y títulos/analíticos según el caso. La traducción pública se realiza con firma y sello de traductora pública matriculada (CTPCBA).',
  reqTitle: 'Requisitos habituales y pautas oficiales',
  reqList: [
    'Si la documentación no está en inglés, presentarla con traducción al inglés.',
    'Traducciones hechas en Australia: deben ser realizadas por traductores acreditados por NAATI.',
    'Traducciones hechas en Argentina: pueden ser hechas por traductor/a público/a.',
    'Verifique SIEMPRE los requisitos vigentes del Departamento de Home Affairs y de la Embajada.',
  ],
  embassyLinksTitle: 'Referencias oficiales (Embajada de Australia en Buenos Aires)',
  embassyA: 'W&H – Preguntas frecuentes (FAQ)',
  embassyALink: 'https://argentina.embassy.gov.au/baircastellano/W_H_FAQ.html',
  embassyB: 'Aplicar por una visa o ciudadanía — Traducciones',
  embassyBLink: 'https://argentina.embassy.gov.au/baircastellano/aplicar.html',
  rnrTitle: 'Antecedentes penales (RNR) y otros documentos',
  rnrBody:
    'Para la W&H Australia, el certificado de antecedentes penales (RNR) argentino suele requerirse con traducción al inglés. También pueden solicitarse, según el trámite, partidas de nacimiento o matrimonio, y títulos/analíticos. Confirme con la autoridad receptora qué documentos necesita traducir.',
  rnrLinkText: 'Guía: traducción pública de antecedentes penales (RNR)',
  rnrLinkHref: '/traduccion-antecedentes-penales',
  docsTitle: 'Cómo cotizar rápido',
  docsBody:
    'Envíe escaneos nítidos o PDFs legibles del documento completo (y de sus legalizaciones/apostilla si existieran). Indique país/organismo de destino y si solicita legalización del CTPCBA. La cotización es sin cargo y los honorarios siguen aranceles mínimos del CTPCBA.',
  disclaimer:
    'Esta información se brinda como orientación general. Verifique siempre los requisitos actuales en sitios oficiales (Home Affairs / Embajada). No se prometen aceptaciones ni plazos; no se comercializan apostillas.',
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná “Documentos Personales”.',
  crossTitle: 'También puede interesarle',
  crossA: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Traducción pública de título universitario y analítico — EN↔ES',
  crossBLink: '/traduccion-titulo-universitario-analitico',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Sworn translations for Australia Work and Holiday (subclass 462) — English ↔ Spanish',
  intro:
    'Guidance on translating Argentine documents into English for the Work and Holiday (subclass 462) visa. The Criminal Record Certificate (RNR) is commonly required; depending on the case, birth/marriage certificates and degrees/transcripts may also be requested. Translations are performed by a licensed sworn translator (CTPCBA).',
  reqTitle: 'Common requirements and official guidance',
  reqList: [
    'If your documents are not in English, submit them with an English translation.',
    'Translations made in Australia must be by NAATI-accredited translators.',
    'Translations made in Argentina may be done by a sworn public translator.',
    'ALWAYS verify current requirements with Home Affairs and the Embassy.',
  ],
  embassyLinksTitle: 'Official references (Australian Embassy in Buenos Aires)',
  embassyA: 'W&H – Frequently Asked Questions (FAQ)',
  embassyALink: 'https://argentina.embassy.gov.au/baircastellano/W_H_FAQ.html',
  embassyB: 'Apply for a visa or citizenship — Translations',
  embassyBLink: 'https://argentina.embassy.gov.au/baircastellano/aplicar.html',
  rnrTitle: 'Criminal record (RNR) and other documents',
  rnrBody:
    'For W&H Australia, the Argentine Criminal Record Certificate (RNR) is often required with an English translation. Depending on your case, birth or marriage certificates and university degrees/transcripts may also be requested. Confirm with the receiving authority which documents need translation.',
  rnrLinkText: 'Guide: sworn translation of criminal record certificates (RNR)',
  rnrLinkHref: '/traduccion-antecedentes-penales',
  docsTitle: 'How to get a fast quote',
  docsBody:
    'Please send clear scans or readable PDFs of the full document (and any legalizations/apostille, if applicable). Include the destination country/authority and whether you need CTPCBA legalization. Quotes are free and professional fees follow CTPCBA minimum tariffs.',
  disclaimer:
    'This information is general guidance. Always check current requirements on official websites (Home Affairs / Embassy). No acceptance or timelines are guaranteed; apostille services are not sold.',
  cta: 'Request a free quote',
  ctaHint: 'In the form, select “Personal Documents”.',
  crossTitle: 'You may also like',
  crossA: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Sworn translation of university degrees and transcripts — EN↔ES',
  crossBLink: '/traduccion-titulo-universitario-analitico',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function WorkAndHolidayAustraliaContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;

  const jsonLd = useMemo(() => {
    const url =
      'https://www.ml-traducciones.com/traduccion-documentos-work-and-holiday-australia';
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

      <h2 className="heading-3 mt-10">{t.reqTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.reqList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-gray-700 mt-2">
        {language === 'en' ? 'Sources:' : 'Fuentes:'}{' '}
        <a
          href={t.embassyALink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sunflower-700 underline"
        >
          {t.embassyA}
        </a>{' '}
        ·{' '}
        <a
          href={t.embassyBLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sunflower-700 underline"
        >
          {t.embassyB}
        </a>
      </p>

      <h2 className="heading-3 mt-10">{t.rnrTitle}</h2>
      <p className="text-gray-700">{t.rnrBody}</p>
      <p className="text-gray-700">
        <Link href={t.rnrLinkHref} className="text-sunflower-700 underline">
          {t.rnrLinkText}
        </Link>
      </p>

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

