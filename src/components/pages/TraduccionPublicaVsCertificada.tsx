/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const UPDATED_MONTH = 'noviembre 2026';
const UPDATED_MONTH_EN = 'November 2026';
const PUBLISHED_ISO = '2026-11-28';

const ES = {
  h1: 'Traducción pública argentina vs. “traducción certificada” (USCIS, consulados, universidades)',
  intro:
    'Esta guía explica cuándo se necesita una traducción pública argentina (Ley 20.305 / CTPCBA) y cuándo suele bastar una “traducción certificada” (por ejemplo, para USCIS en Estados Unidos). Siempre confirme con la institución destinataria qué formato y certificaciones exige.',
  tableTitle: 'Diferencias prácticas',
  tableHeadA: 'Destino / Receptor',
  tableHeadB: 'Exigencia habitual',
  tableHeadC: '¿Se requiere CTPCBA?',
  rows: [
    {
      k: 'r1',
      a: 'USCIS (EE. UU.)',
      b: 'Traducción completa al inglés con certificación del traductor sobre exactitud y competencia (8 CFR 103.2(b)(3)). No exige “traductor público” ni notarización.',
      c: 'No. Suele bastar certificación del traductor con sus datos y firma.',
    },
    {
      k: 'r2',
      a: 'Consulados / Embajadas',
      b: 'Depende del país. Pueden admitir traducciones certificadas o exigir traducción pública/legalización local. Verificar instructivo específico.',
      c: 'A veces sí (legalización CTPCBA) si así lo indica el consulado.',
    },
    {
      k: 'r3',
      a: 'Universidades / Colegios profesionales',
      b: 'Admiten traducción certificada o exigen traducción pública argentina, según el reglamento.',
      c: 'Frecuente. Confirmar con la institución.',
    },
    {
      k: 'r4',
      a: 'Organismos públicos argentinos',
      b: 'La regla local es traducción pública por traductor/a público/a matriculado/a. Puede requerirse legalización CTPCBA.',
      c: 'Sí, cuando el organismo lo solicita.',
    },
  ],
  lawTitle: 'En Argentina: “traducción pública” (Ley 20.305) vs. “jurada”',
  lawBody:
    'En la Argentina, la figura legal es la traducción pública (Ley 20.305). El término “traducción jurada” es de uso común en España, no en la normativa argentina. Las traducciones públicas llevan firma y sello del/de la traductor/a público/a matriculado/a y pueden legalizarse en el CTPCBA.',
  uscisTitle: 'USCIS: texto de referencia (8 CFR 103.2(b)(3))',
  uscisBody:
    '“Cualquier documento en idioma extranjero presentado a USCIS deberá ir acompañado de una traducción completa al inglés que el traductor haya certificado como completa y exacta, y de la certificación de que el traductor es competente para traducir del idioma extranjero al inglés.” USCIS no exige traducción “jurada” ni notarizada; basta la certificación del traductor con sus datos.',
  checkTitle: 'Recomendación clave',
  checkBody:
    'Verifique SIEMPRE con el receptor (consulado, universidad, tribunal, organismo) el formato requerido (archivo con firma digital vs. papel), si se requiere legalización del CTPCBA y si corresponde apostillar la traducción (en formato electrónico único cuando la legalización es digital).',
  errorsTitle: 'Errores comunes',
  errors: [
    'Suponer que “traducción jurada” extranjera es igual a traducción pública argentina.',
    'Pedir notarización cuando USCIS solo solicita la certificación del traductor.',
    'Omitir la legalización CTPCBA cuando el organismo argentino la exige.',
    'Presentar impresos de PDFs firmados digitalmente cuando el receptor exige archivos con firma digital verificable.',
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Sirve una “traducción certificada” para USCIS?',
      a: 'Sí. USCIS exige traducción completa + certificación del traductor sobre exactitud y competencia (8 CFR 103.2(b)(3)). No pide traducción pública argentina ni notarización.',
    },
    {
      q: '¿Cuándo necesito traducción pública argentina?',
      a: 'Para presentaciones ante organismos públicos argentinos y cuando una institución así lo exige (p. ej., universidades, consulados).',
    },
    {
      q: '¿Se puede apostillar la traducción?',
      a: 'Si el receptor lo pide y la traducción está legalizada digitalmente por CTPCBA/CPBA, la apostilla se hace solo en formato electrónico y en un único PDF, según Cancillería.',
    },
    {
      q: '¿Publican precios de apostilla o plazos?',
      a: 'No. No se publican importes ni plazos de TAD. Para traducir, cotización sin cargo vía formulario.',
    },
  ],
  sourcesTitle: 'Fuentes oficiales',
  sources: [
    {
      href: 'https://www.law.cornell.edu/cfr/text/8/103.2',
      text: '8 CFR 103.2(b)(3) — LII / Cornell (traducciones para USCIS)',
    },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Cancillería — Apostilla / Legalización con validez internacional (TAD)',
    },
    {
      href: 'https://www.traductores.org.ar/matriculados/legalizaciones/',
      text: 'CTPCBA — Legalizaciones (qué se certifica; digital vs. ológrafa)',
    },
  ],
  crossTitle: 'Lea también',
  crossA: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Apostilla, traducción y legalización: el orden correcto',
  crossBLink: '/apostilla-traduccion-publica-legalizacion-orden',
  crossC: 'Documentos extranjeros → Argentina: orden del trámite',
  crossCLink: '/traduccion-documentos-extranjeros-argentina',
  updated: `Actualizado: ${UPDATED_MONTH}`,
  cta: 'Solicitar cotización gratuita',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Argentine “traducción pública” vs. “certified translation” (USCIS, consulates, universities)',
  intro:
    'This guide explains when an Argentine sworn translation (Law 20.305 / CTPCBA) is required and when a “certified translation” normally suffices (e.g., for USCIS in the United States). Always check the recipient’s instructions.',
  tableTitle: 'Practical differences',
  tableHeadA: 'Recipient',
  tableHeadB: 'Typical requirement',
  tableHeadC: 'CTPCBA required?',
  rows: [
    {
      k: 'r1',
      a: 'USCIS (United States)',
      b: 'Full English translation with the translator’s certification of completeness and competence (8 CFR 103.2(b)(3)); no “sworn translator” or notarization required.',
      c: 'No. A translator’s signed certification normally suffices.',
    },
    {
      k: 'r2',
      a: 'Consulates / Embassies',
      b: 'Varies by country. Some accept certified translations; others require Argentine sworn translations and local legalization. Check the specific instructions.',
      c: 'Sometimes yes (CTPCBA legalization) if the consulate says so.',
    },
    {
      k: 'r3',
      a: 'Universities / Professional bodies',
      b: 'Rules vary. Some accept certified translations; others require Argentine sworn translations.',
      c: 'Common. Confirm with the institution.',
    },
    {
      k: 'r4',
      a: 'Argentine public bodies',
      b: 'Argentine rule: sworn translations by licensed sworn translators. CTPCBA legalization may be required.',
      c: 'Yes, when the body requires it.',
    },
  ],
  lawTitle: 'In Argentina: “traducción pública” (Law 20.305) vs “jurada”',
  lawBody:
    'In Argentina, the legal figure is the “traducción pública” (Law 20.305). The term “traducción jurada” is standard in Spain, not in Argentine law. Argentine sworn translations bear the translator’s signature and seal and may be legalized by CTPCBA.',
  uscisTitle: 'USCIS: reference text (8 CFR 103.2(b)(3))',
  uscisBody:
    '“Any document containing foreign language submitted to USCIS shall be accompanied by a full English language translation which the translator has certified as complete and accurate, and by the translator’s certification that he or she is competent to translate...” USCIS does not require a sworn/notarized translator — a translator’s certification with identifying details suffices.',
  checkTitle: 'Key recommendation',
  checkBody:
    'ALWAYS confirm with the recipient (consulate, university, court, public body) the required format (digitally‑signed file vs paper), whether CTPCBA legalization is needed, and whether the translation must be apostilled (electronically, as a single PDF where the legalization is digital).',
  errorsTitle: 'Common mistakes',
  errors: [
    'Assuming a foreign “sworn translation” equals an Argentine sworn translation.',
    'Requesting notarization when USCIS only asks for a translator’s certification.',
    'Omitting CTPCBA legalization when an Argentine institution requires it.',
    'Submitting printouts of digitally signed PDFs when the recipient requires digitally signed files.',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Is a “certified translation” enough for USCIS?',
      a: 'Yes. USCIS requires a full English translation with the translator’s certification of completeness and competence (8 CFR 103.2(b)(3)). No Argentine sworn translation or notarization is required.',
    },
    {
      q: 'When do I need an Argentine sworn translation?',
      a: 'For filings before Argentine public bodies and whenever an institution explicitly requires it (e.g., universities, consulates).',
    },
    {
      q: 'Can the translation be apostilled?',
      a: 'If requested and the translation was digitally legalized by CTPCBA/CPBA, the MFA will apostille only in electronic form in a single PDF, per official guidance.',
    },
    {
      q: 'Do you publish apostille fees or timelines?',
      a: 'No. TAD fees/timelines are not published here. Translation quotes are free via the form.',
    },
  ],
  sourcesTitle: 'Official sources',
  sources: [
    {
      href: 'https://www.law.cornell.edu/cfr/text/8/103.2',
      text: '8 CFR 103.2(b)(3) — LII / Cornell (translations for USCIS)',
    },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Ministry of Foreign Affairs — Apostille / International Legalization (TAD)',
    },
    {
      href: 'https://www.traductores.org.ar/matriculados/legalizaciones/',
      text: 'CTPCBA — Legalizations (what is certified; digital vs paper)',
    },
  ],
  crossTitle: 'You may also like',
  crossA: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Apostille, translation and legalization: the correct order',
  crossBLink: '/apostilla-traduccion-publica-legalizacion-orden',
  crossC: 'Foreign documents → Argentina: order of steps',
  crossCLink: '/traduccion-documentos-extranjeros-argentina',
  updated: `Updated: ${UPDATED_MONTH_EN}`,
  cta: 'Request a free quote',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function TraduccionPublicaVsCertificadaContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;
  const url =
    'https://www.ml-traducciones.com/traduccion-publica-vs-certificada';

  const jsonLdArticle = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: t.h1,
      inLanguage: language,
      author: { '@type': 'Person', name: t.metaAuthor },
      publisher: { '@type': 'Organization', name: 'María E. Lo Bianco' },
      datePublished: PUBLISHED_ISO,
      dateModified: PUBLISHED_ISO,
      mainEntityOfPage: url,
      url,
    };
  }, [language, t]);

  const jsonLdBreadcrumbs = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: language === 'en' ? 'Home' : 'Inicio',
          item: 'https://www.ml-traducciones.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: t.breadcrumbBlog,
          item: 'https://www.ml-traducciones.com/blog/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: t.h1,
          item: url,
        },
      ],
    };
  }, [language, t]);

  const jsonLdFaq = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    };
  }, [t]);

  return (
    <article className="container-width px-4 sm:px-6 lg:px-8 prose max-w-3xl prose-slate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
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
      <p className="text-lg text-gray-700">{t.intro}</p>

      <h2 className="heading-3 mt-10">{t.tableTitle}</h2>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-2 border-b">{t.tableHeadA}</th>
              <th className="text-left p-2 border-b">{t.tableHeadB}</th>
              <th className="text-left p-2 border-b">{t.tableHeadC}</th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.k}>
                <td className="p-2 border-b">{r.a}</td>
                <td className="p-2 border-b">{r.b}</td>
                <td className="p-2 border-b">{r.c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="heading-3 mt-10">{t.lawTitle}</h2>
      <p className="text-gray-700">{t.lawBody}</p>

      <h2 className="heading-3 mt-10">{t.uscisTitle}</h2>
      <p className="text-gray-700">{t.uscisBody}</p>

      <h2 className="heading-3 mt-10">{t.checkTitle}</h2>
      <p className="text-gray-700">{t.checkBody}</p>

      <h2 className="heading-3 mt-10">{t.errorsTitle}</h2>
      <ul className="list-disc pl-6">
        {t.errors.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>

      <h2 className="heading-3 mt-10">{t.faqTitle}</h2>
      <div className="space-y-4">
        {t.faq.map((f) => (
          <div key={f.q}>
            <p className="font-semibold">{f.q}</p>
            <p className="text-gray-700">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-sm text-gray-600">
        {t.updated}
      </div>

      <div className="mt-10">
        <a href="/#contact" className="btn-primary">
          {t.cta}
        </a>
      </div>

      <hr className="my-10" />
      <h3 className="heading-4 mb-4">{t.sourcesTitle}</h3>
      <ul className="list-disc pl-6">
        {t.sources.map((s) => (
          <li key={s.href}>
            <a className="text-sunflower-700 underline" href={s.href} target="_blank" rel="noopener noreferrer">
              {s.text}
            </a>
          </li>
        ))}
      </ul>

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
      </ul>
    </article>
  );
}

