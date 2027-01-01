/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const ES = {
  h1: 'Traducción pública al inglés para visas y trámites en Reino Unido (UKVI)',
  intro:
    'Guía práctica para presentar documentación argentina en inglés en trámites de visas y migraciones del Reino Unido (UKVI / Home Office): estudio, trabajo, familia y gestiones relacionadas. Traducción pública inglés ↔ español con firma y sello de traductora pública matriculada (CTPCBA).',
  whenTitle: '¿Para qué trámites suele pedirse traducción?',
  whenList: [
    'Visas de estudio (student) y documentación académica de apoyo.',
    'Visas de trabajo y patrocinio laboral.',
    'Visas o rutas de familia / pareja y evidencia civil.',
    'Otras presentaciones ante UKVI o consulados del Reino Unido cuando el checklist lo indica.',
  ],
  docsTitle: 'Documentos argentinos que suelen solicitarse',
  docsList: [
    'Partidas de nacimiento o matrimonio y certificados de estado civil.',
    'Certificado de antecedentes penales (RNR), cuando el programa lo pide.',
    'Títulos, diplomas y certificados analíticos.',
    'Constancias laborales, bancarias o judiciales según el caso.',
  ],
  ruleTitle: 'Qué suele decir la guía pública del Home Office sobre traducciones',
  ruleBody:
    'En varias guías públicas del Gobierno del Reino Unido, si un documento no está en inglés o galés, suele pedirse acompañarlo de una traducción completa que pueda verificarse de forma independiente. En términos generales, la traducción incluye confirmación de que es exacta, la fecha, el nombre completo y la firma del traductor, y datos de contacto. Según el tipo de solicitud (por ejemplo, ciertas presentaciones desde dentro del Reino Unido), la guía puede pedir además certificación o credenciales del traductor. Estos criterios varían por ruta y se actualizan: no los tomes como regla fija para tu caso.',
  cautionNote:
    'Confirmá SIEMPRE los requisitos vigentes en la guía oficial de tu visa o checklist de UKVI / Home Office (o con tu abogado/asesor). Esta página es informativa y no garantiza aceptación.',
  orderTitle: 'Orden habitual desde Argentina',
  orderSteps: [
    'Si el organismo pide el original con validez internacional: apostilla del ORIGINAL ante la autoridad competente (en Argentina, normalmente Cancillería TAD u otro canal según el documento). La apostilla la gestiona el cliente; no se ofrece como servicio aquí.',
    'Traducción pública al inglés (firma y sello).',
    'Legalización CTPCBA de la firma y del sello de la traductora, solo si el destinatario la solicita.',
  ],
  quoteTitle: 'Cómo cotizar',
  quoteBody:
    'Enviá escaneos o PDFs legibles del documento completo y de cualquier apostilla/legalización previa. Indicá el tipo de visa o trámite y si pedís legalización CTPCBA. Cotización sin cargo; honorarios según aranceles mínimos sugeridos del CTPCBA.',
  sourcesTitle: 'Fuentes oficiales (consultar vigentes)',
  src1: 'GOV.UK — Visiting the UK: guide to supporting documents (traducciones)',
  src1Link:
    'https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk',
  src2: 'GOV.UK — Certifying a translation',
  src2Link: 'https://www.gov.uk/certifying-a-document',
  src3: 'Cancillería — Apostilla / TAD',
  src3Link: 'https://www.argentina.gob.ar/cancilleria/servicios/apostilla',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿UKVI acepta una traducción pública argentina?',
      a: 'Muchas guías del Home Office describen qué debe incluir una traducción (exactitud, fecha, identidad y contacto del traductor). No equivalen automáticamente a la matrícula CTPCBA. Verificá la guía de tu ruta.',
    },
    {
      q: '¿Necesito apostilla para el Reino Unido?',
      a: 'Depende del documento y del receptor. Si corresponde apostilla del original, la emite la autoridad competente y la gestiona el cliente. No se comercializan apostillas aquí.',
    },
    {
      q: '¿Trabajan solo inglés ↔ español?',
      a: 'Sí. Solo el par inglés ↔ español, como traductora pública matriculada en el CTPCBA.',
    },
    {
      q: '¿Hay precios publicados?',
      a: 'No se publican importes ni plazos. Cotización gratuita por el formulario.',
    },
  ],
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná “Documentos Personales” o “Académicos”, según corresponda.',
  crossTitle: 'También puede interesarte',
  crossA: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Traducción pública de título universitario y analítico',
  crossBLink: '/traduccion-titulo-universitario-analitico',
  crossC: 'Traducción pública de partidas de nacimiento y matrimonio',
  crossCLink: '/traduccion-partida-nacimiento-matrimonio',
  crossD: '¿Cuánto cuesta una traducción pública?',
  crossDLink: '/cuanto-cuesta-traduccion-publica',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Sworn English translation for UK visas and filings (UKVI)',
  intro:
    'Practical guide for submitting Argentine documents in English for UK visas and immigration filings (UKVI / Home Office): study, work, family and related procedures. English ↔ Spanish sworn translation with signature and seal of a CTPCBA-licensed translator.',
  whenTitle: 'When is a translation usually requested?',
  whenList: [
    'Student visas and supporting academic documents.',
    'Work visas and employment sponsorship evidence.',
    'Family / partner routes and civil-status evidence.',
    'Other UKVI or UK consulate filings when the checklist requires it.',
  ],
  docsTitle: 'Argentine documents commonly requested',
  docsList: [
    'Birth or marriage certificates and civil-status certificates.',
    'Criminal record certificate (RNR), when the programme asks for it.',
    'Degrees, diplomas and academic transcripts.',
    'Employment, banking or court papers depending on the case.',
  ],
  ruleTitle: 'What public Home Office guidance often says about translations',
  ruleBody:
    'Across several GOV.UK guides, if a document is not in English or Welsh it is often required to be accompanied by a full translation that can be independently verified. In general terms, the translation includes confirmation that it is accurate, the date, the translator’s full name and signature, and contact details. Depending on the route (for example, certain in-country applications), guidance may also ask for certification or translator credentials. These criteria vary by route and change over time: do not treat them as a fixed rule for your case.',
  cautionNote:
    'ALWAYS confirm current requirements in the official guide or checklist for your UKVI / Home Office route (or with your attorney/advisor). This page is informational and does not guarantee acceptance.',
  orderTitle: 'Typical order from Argentina',
  orderSteps: [
    'If the recipient needs an internationally authenticated original: apostille the ORIGINAL before the competent authority (in Argentina, typically MFA TAD or another channel depending on the document). Apostille is arranged by the client; it is not offered as a service here.',
    'Sworn translation into English (signature and seal).',
    'CTPCBA legalization of the translator’s signature and seal only if the recipient requires it.',
  ],
  quoteTitle: 'How to get a quote',
  quoteBody:
    'Send readable scans or PDFs of the full document and any prior apostille/legalization. Indicate the visa or filing type and whether you need CTPCBA legalization. Quotes are free; fees follow CTPCBA suggested minimum tariffs.',
  sourcesTitle: 'Official sources (check current versions)',
  src1: 'GOV.UK — Visiting the UK: guide to supporting documents (translations)',
  src1Link:
    'https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk',
  src2: 'GOV.UK — Certifying a translation',
  src2Link: 'https://www.gov.uk/certifying-a-document',
  src3: 'Argentine MFA — Apostille / TAD',
  src3Link: 'https://www.argentina.gob.ar/cancilleria/servicios/apostilla',
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Does UKVI accept an Argentine sworn translation?',
      a: 'Many Home Office guides describe what a translation should include (accuracy, date, translator identity and contact). That is not automatically the same as CTPCBA licensing. Check the guide for your route.',
    },
    {
      q: 'Do I need an apostille for the UK?',
      a: 'It depends on the document and the recipient. When an apostille of the original is required, it is issued by the competent authority and arranged by the client. Apostilles are not sold here.',
    },
    {
      q: 'Do you work only English ↔ Spanish?',
      a: 'Yes. English ↔ Spanish only, as a sworn translator licensed by the CTPCBA.',
    },
    {
      q: 'Are prices published?',
      a: 'No amounts or timelines are published. Free quotes via the form.',
    },
  ],
  cta: 'Request a free quote',
  ctaHint: 'In the form, select “Personal” or “Academic Documents”, as applicable.',
  crossTitle: 'You may also like',
  crossA: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Sworn translation of university degrees and transcripts',
  crossBLink: '/traduccion-titulo-universitario-analitico',
  crossC: 'Sworn translation of birth and marriage certificates',
  crossCLink: '/traduccion-partida-nacimiento-matrimonio',
  crossD: 'How much does a sworn translation cost?',
  crossDLink: '/cuanto-cuesta-traduccion-publica',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function DocumentosReinoUnidoUkviContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;
  const url =
    'https://www.ml-traducciones.com/traduccion-documentos-reino-unido-ukvi';

  const jsonLdArticle = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: t.h1,
      inLanguage: language,
      author: { '@type': 'Person', name: t.metaAuthor },
      publisher: { '@type': 'Organization', name: 'María E. Lo Bianco' },
      mainEntityOfPage: url,
      url,
    }),
    [language, t]
  );

  const jsonLdFaq = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }),
    [t]
  );

  return (
    <article className="container-width px-4 sm:px-6 lg:px-8 prose max-w-3xl prose-slate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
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

      <h2 className="heading-3 mt-10">{t.whenTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.whenList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="heading-3 mt-10">{t.docsTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.docsList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-gray-700 mt-2">
        <Link
          href="/traduccion-partida-nacimiento-matrimonio"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'Birth/marriage certificates' : 'Partidas'}
        </Link>
        {' · '}
        <Link
          href="/traduccion-antecedentes-penales"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'Criminal records' : 'Antecedentes penales'}
        </Link>
        {' · '}
        <Link
          href="/traduccion-titulo-universitario-analitico"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'Degrees/transcripts' : 'Títulos / analíticos'}
        </Link>
        {' · '}
        <Link
          href="/traduccion-documentos-laborales-bancarios"
          className="text-sunflower-700 underline"
        >
          {language === 'en'
            ? 'Employment/banking documents'
            : 'Documentos laborales / bancarios'}
        </Link>
      </p>

      <h2 className="heading-3 mt-10">{t.ruleTitle}</h2>
      <p className="text-gray-700">{t.ruleBody}</p>
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-4">
        <p className="text-gray-800 text-sm">{t.cautionNote}</p>
      </div>

      <h2 className="heading-3 mt-10">{t.orderTitle}</h2>
      <ol className="list-decimal pl-6 text-gray-700">
        {t.orderSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      <h2 className="heading-3 mt-10">{t.quoteTitle}</h2>
      <p className="text-gray-700">{t.quoteBody}</p>

      <h2 className="heading-3 mt-10">{t.sourcesTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        <li>
          <a
            href={t.src1Link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sunflower-700 underline"
          >
            {t.src1}
          </a>
        </li>
        <li>
          <a
            href={t.src2Link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sunflower-700 underline"
          >
            {t.src2}
          </a>
        </li>
        <li>
          <a
            href={t.src3Link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sunflower-700 underline"
          >
            {t.src3}
          </a>
        </li>
      </ul>

      <h2 className="heading-3 mt-10">{t.faqTitle}</h2>
      <div className="space-y-4">
        {t.faq.map((f) => (
          <div key={f.q}>
            <p className="font-semibold text-gray-900">{f.q}</p>
            <p className="text-gray-700">{f.a}</p>
          </div>
        ))}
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
        <li>
          <Link className="text-sunflower-700 underline" href={t.crossCLink}>
            {t.crossC}
          </Link>
        </li>
        <li>
          <Link className="text-sunflower-700 underline" href={t.crossDLink}>
            {t.crossD}
          </Link>
        </li>
      </ul>
    </article>
  );
}
