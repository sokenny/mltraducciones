/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const UPDATED_MONTH = 'noviembre 2026';
const UPDATED_MONTH_EN = 'November 2026';
const PUBLISHED_ISO = '2026-11-28';

const ES = {
  h1: '¿Cuánto cuesta una traducción pública en Buenos Aires?',
  intro:
    'En la Argentina, el CTPCBA publica aranceles mínimos orientativos por foja (500 palabras o fracción) que sirven de referencia para calcular la traducción pública (EN↔ES). A continuación se detallan los mínimos orientativos vigentes al 1/9/2026 (idioma inglés, Columna I), junto con un ejemplo de cálculo. Son aranceles mínimos definidos por el CTPCBA; no constituyen el precio de la profesional.',
  tableTitle: 'Aranceles mínimos orientativos del CTPCBA — Inglés (Columna I) — 1/9/2026',
  tableNote:
    'Fuente: CTPCBA — Aranceles mínimos orientativos (Septiembre 2026). Foja = 500 palabras o fracción.',
  tableHeadA: 'Categoría',
  tableHeadB: 'Al español',
  tableHeadC: 'Al idioma extranjero',
  rows: [
    {
      k: 'r1',
      cat: 'Documentos personales (partidas, pasaportes, certificados, etc.)',
      es: '$76.900',
      en: '$92.300',
    },
    {
      k: 'r2',
      cat: 'Educativos (programas, analíticos, diplomas y afines)',
      es: '$88.400',
      en: '$106.100',
    },
    {
      k: 'r3',
      cat: 'Poderes, escrituras, actas; judiciales; comercio, contratos, balances, societarios; técnicos/científicos; patentes',
      es: '$107.600',
      en: '$129.200',
    },
  ],
  copiesNote:
    'Copias de documentos ya traducidos por la misma traductora: mínimo 30 % del valor del trabajo original.',
  legalizationTitle: 'Legalización del CTPCBA (si el organismo la exige)',
  legalizationBody:
    'La legalización certifica la firma y el sello de la traductora pública (no el contenido). Modalidades y aranceles vigentes: legalización ológrafa simple $33.000; ológrafa urgente $38.000; digital simple $33.000; digital urgente $48.000.',
  exampleTitle: 'Ejemplo de cálculo (solo a modo ilustrativo con mínimos CTPCBA)',
  exampleBody:
    'Partida de 1 foja (500 palabras o menos) del español al inglés + legalización digital del CTPCBA: traducción (Categoría “Documentos personales”, al idioma extranjero) $92.300 + legalización digital simple $33.000 = Total $125.300. Si el organismo requiere más copias u otro formato, el total puede variar.',
  turnaroundTitle: 'Plazos y factores que influyen',
  turnaroundList: [
    'Extensión y complejidad del documento (cantidad de fojas, terminología).',
    'Tipo de legalización del CTPCBA (digital/ológrafa) solicitada por el organismo.',
    'Apostilla por TAD (trámite a cargo del/la cliente) cuando corresponda.',
  ],
  apostilleTitle: 'Apostilla (TAD) — orientación',
  apostilleBody:
    'La apostilla siempre la tramita el/la cliente por TAD/Colegio de Escribanos. Si la traducción está legalizada digitalmente por el CTPCBA/CPBA y debe apostillarse, Cancillería emite la apostilla solo en formato electrónico, con firma digital y en un único PDF. Podemos orientar el paso a paso: escriba por el formulario.',
  whatToSendTitle: 'Qué enviar para cotizar con precisión',
  whatToSendList: [
    'Escaneos nítidos o PDFs del documento completo (y legalizaciones/apostillas, si existen).',
    'País/organismo de destino y requisitos (formato, cantidad de copias, si piden legalización CTPCBA, etc.).',
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Estos importes son el precio de la traductora?',
      a: 'No. Son aranceles mínimos orientativos establecidos por el CTPCBA y sirven como referencia. Solicite su cotización personalizada mediante el formulario.',
    },
    {
      q: '¿Cómo se cuenta la foja?',
      a: 'Se considera foja a 500 palabras del documento fuente (o fracción). Documentos de menos de 500 palabras equivalen igualmente a una foja.',
    },
    {
      q: '¿La legalización del CTPCBA es obligatoria?',
      a: 'Depende del organismo receptor. Muchas instituciones la exigen. Si corresponde, se agrega al costo de traducción.',
    },
    {
      q: '¿Publican precios o plazos de apostilla TAD?',
      a: 'No. Remitimos a las páginas oficiales de Cancillería. La apostilla la tramita el/la cliente; podemos orientar el proceso.',
    },
  ],
  sourcesTitle: 'Fuentes oficiales',
  sources: [
    {
      href: 'https://www.traductores.org.ar/matriculados/aranceles-orientativos/',
      text: 'CTPCBA — Aranceles mínimos orientativos',
    },
    {
      href: 'https://www.traductores.org.ar/wp-content/uploads/2026/08/01-Aranceles_Septiembre-2026-.pdf',
      text: 'CTPCBA — PDF Aranceles (Septiembre 2026)',
    },
    {
      href: 'https://www.traductores.org.ar/matriculados/legalizaciones/',
      text: 'CTPCBA — Legalizaciones y aranceles',
    },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Cancillería — Apostilla / Legalización con validez internacional (TAD)',
    },
  ],
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná la opción que mejor describa tu trámite.',
  crossTitle: 'Leé también',
  crossA: 'Apostilla, traducción y legalización: orden correcto del trámite',
  crossALink: '/apostilla-traduccion-publica-legalizacion-orden',
  crossB: 'Documento extranjero → Argentina: apostilla, traducción EN→ES, CTPCBA',
  crossBLink: '/traduccion-documentos-extranjeros-argentina',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
  updated: `Actualizado: ${UPDATED_MONTH}`,
};

const EN = {
  h1: 'How much does a sworn translation cost in Buenos Aires?',
  intro:
    'In Argentina, CTPCBA publishes minimum orientative tariffs per page (500 words or fraction) used to estimate sworn translations (EN↔ES). Below are the English‑pair minimums in force as of 9/1/2026 (Column I), plus an example calculation. These are CTPCBA minimums, not the professional’s own price.',
  tableTitle: 'CTPCBA minimum orientative tariffs — English (Column I) — 9/1/2026',
  tableNote: 'Source: CTPCBA — Orientative Tariffs (September 2026). One page = 500 words or fraction.',
  tableHeadA: 'Category',
  tableHeadB: 'Into Spanish',
  tableHeadC: 'Into English',
  rows: [
    { k: 'r1', cat: 'Personal documents (vital records, passports, certificates, etc.)', es: '$76,900', en: '$92,300' },
    { k: 'r2', cat: 'Academic (syllabi, transcripts, diplomas and related)', es: '$88,400', en: '$106,100' },
    {
      k: 'r3',
      cat: 'Powers, deeds, acts; judicial; commercial papers, contracts, financials; corporate; technical/scientific; patents',
      es: '$107,600',
      en: '$129,200',
    },
  ],
  copiesNote:
    'Copies of documents already translated by the same translator: at least 30% of the original work’s value.',
  legalizationTitle: 'CTPCBA legalization (when required)',
  legalizationBody:
    'Legalization certifies the sworn translator’s signature and seal (not the content). Current fees: paper simple $33,000; paper urgent $38,000; digital simple $33,000; digital urgent $48,000.',
  exampleTitle: 'Worked example (illustrative only with CTPCBA minimums)',
  exampleBody:
    'One‑page birth certificate (≤500 words) Spanish→English + CTPCBA digital legalization: translation (Personal docs, into English) $92,300 + digital simple legalization $33,000 = Total $125,300. More copies/requirements may change the total.',
  turnaroundTitle: 'Turnaround and what affects it',
  turnaroundList: [
    'Length and complexity (page count, terminology).',
    'Requested CTPCBA legalization type (digital vs paper).',
    'Apostille via TAD (handled by the client) where applicable.',
  ],
  apostilleTitle: 'Apostille (TAD) — guidance',
  apostilleBody:
    'The client processes apostilles via TAD/Notaries. If a CTPCBA/CPBA‑digitally‑legalized translation needs an apostille, the MFA issues it only in electronic form with a digital signature, as a single PDF. We can guide you — use the form.',
  whatToSendTitle: 'What to send for an accurate quote',
  whatToSendList: [
    'Clear scans or PDFs of the full document (and any legalizations/apostilles).',
    'Destination authority and filing requirements (format, number of copies, CTPCBA legalization, etc.).',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Are these the translator’s prices?',
      a: 'No. These are CTPCBA minimum orientative tariffs used as reference. Please request a personalized quote via the form.',
    },
    {
      q: 'How is a page counted?',
      a: 'One page equals 500 source words (or fraction). Documents under 500 words still count as one page.',
    },
    {
      q: 'Is CTPCBA legalization mandatory?',
      a: 'It depends on the recipient. Many institutions require it. When applicable, it is added on top of the translation fee.',
    },
    {
      q: 'Do you publish TAD apostille fees or timelines?',
      a: 'No. Please see the Ministry of Foreign Affairs official pages. The client handles apostilles; we can guide the process.',
    },
  ],
  sourcesTitle: 'Official sources',
  sources: [
    { href: 'https://www.traductores.org.ar/matriculados/aranceles-orientativos/', text: 'CTPCBA — Orientative Tariffs' },
    {
      href: 'https://www.traductores.org.ar/wp-content/uploads/2026/08/01-Aranceles_Septiembre-2026-.pdf',
      text: 'CTPCBA — Tariffs PDF (September 2026)',
    },
    { href: 'https://www.traductores.org.ar/matriculados/legalizaciones/', text: 'CTPCBA — Legalizations and fees' },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'MFA — Apostille / International Legalization (TAD)',
    },
  ],
  cta: 'Request a free quote',
  ctaHint: 'In the form, select the option that best describes your filing.',
  crossTitle: 'Related reading',
  crossA: 'Apostille, translation and legalization: correct order',
  crossALink: '/apostilla-traduccion-publica-legalizacion-orden',
  crossB: 'Foreign document → Argentina: apostille, EN→ES, CTPCBA',
  crossBLink: '/traduccion-documentos-extranjeros-argentina',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
  updated: `Updated: ${UPDATED_MONTH_EN}`,
};

export default function CuantoCuestaTraduccionPublicaContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;

  const url = 'https://www.ml-traducciones.com/cuanto-cuesta-traduccion-publica';

  const jsonLdArticle = useMemo(() => {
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
      datePublished: PUBLISHED_ISO,
      dateModified: PUBLISHED_ISO,
    };
  }, [language, t]);

  const jsonLdBreadcrumbs = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: language === 'en' ? 'Home' : 'Inicio', item: 'https://www.ml-traducciones.com/' },
        { '@type': 'ListItem', position: 2, name: t.breadcrumbBlog, item: 'https://www.ml-traducciones.com/blog/' },
        { '@type': 'ListItem', position: 3, name: t.h1, item: url },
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
      <p className="text-lg text-gray-700 mb-6">{t.intro}</p>

      <h2 className="heading-3 mt-10">{t.tableTitle}</h2>
      <p className="text-sm text-gray-600">{t.tableNote}</p>
      <div className="overflow-x-auto mt-3">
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
                <td className="p-2 border-b">{r.cat}</td>
                <td className="p-2 border-b">{r.es}</td>
                <td className="p-2 border-b">{r.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-600 mt-2">{t.copiesNote}</p>

      <h2 className="heading-3 mt-10">{t.legalizationTitle}</h2>
      <p className="text-gray-700">{t.legalizationBody}</p>

      <h2 className="heading-3 mt-10">{t.exampleTitle}</h2>
      <p className="text-gray-700">{t.exampleBody}</p>

      <h2 className="heading-3 mt-10">{t.turnaroundTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.turnaroundList.map((f: string) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h2 className="heading-3 mt-10">{t.whatToSendTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.whatToSendList.map((f: string) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h2 className="heading-3 mt-10">{t.faqTitle}</h2>
      <div className="space-y-4">
        {t.faq.map((f: { q: string; a: string }) => (
          <div key={f.q}>
            <p className="font-semibold">{f.q}</p>
            <p className="text-gray-700">{f.a}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 text-sm text-gray-600">{t.updated}</div>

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

      <hr className="my-10" />
      <h3 className="heading-4 mb-4">{t.sourcesTitle}</h3>
      <ul className="list-disc pl-6">
        {t.sources.map((s: { href: string; text: string }) => (
          <li key={s.href}>
            <a
              className="text-sunflower-700 underline"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.text}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

