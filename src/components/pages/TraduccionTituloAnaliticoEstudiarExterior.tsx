/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const UPDATED_MONTH = 'noviembre 2026';
const UPDATED_MONTH_EN = 'November 2026';
const PUBLISHED_ISO = '2026-11-28';

const ES = {
  h1: 'Traducción de título y analítico para estudiar en el exterior',
  intro:
    'Para presentar títulos, certificados analíticos (transcripts) y programas fuera de la Argentina, el recorrido típico es: 1) legalizaciones previas del Ministerio de Educación (según fecha de emisión y nivel); 2) apostilla del ORIGINAL; 3) traducción pública EN↔ES; 4) legalización del CTPCBA; 5) apostilla de la traducción si el país de destino la exige. Verifique siempre los requisitos específicos de su universidad o autoridad extranjera.',
  chainTitle: 'Cadena del trámite (resumen)',
  chain: [
    'Legalizaciones previas (educativas) cuando corresponda.',
    'Apostilla del ORIGINAL (Cancillería TAD o Colegio de Escribanos).',
    'Traducción pública EN↔ES por traductor/a público/a matriculado/a.',
    'Legalización del CTPCBA de firma y sello de la traductora.',
    'Apostilla de la traducción si lo requiere el destino (formato electrónico, único PDF si la legalización es digital).',
  ],
  cutoffsTitle: 'Fechas de corte (documentación académica argentina)',
  cutoffsLead:
    'Según Cancillería (CGEST), los documentos educativos deben cumplir estas legalizaciones previas antes de la apostilla:',
  tableHeadA: 'Nivel',
  tableHeadB: 'Emitidos antes de',
  tableHeadC: 'Desde',
  tableHeadD: 'Legalización previa',
  rowUni: 'Universitarios',
  rowUniBefore: '01/01/2012',
  rowUniSince: '01/01/2012',
  rowUniReq:
    'Antes de 2012: Ministerio del Interior. Desde 2012: Dirección de Gestión y Fiscalización Universitaria (Min. de Educación, tramitado por la universidad).',
  rowSec: 'Secundarios / Terciarios',
  rowSecBefore: '01/01/2010',
  rowSecSince: '01/01/2010',
  rowSecReq:
    'Antes de 2010: Ministerio del Interior. Desde 2010: Ministerio de Educación de la provincia de emisión.',
  tipsTitle: 'Recomendaciones para universidades del exterior',
  tips: [
    'Confirme formato de presentación (archivo con firma digital vs papel, cantidad de copias, sellos adicionales).',
    'Solicite apostilla/validación en origen para documentación extranjera; luego, traduzca en Argentina y legalice en el CTPCBA si le piden.',
    'Si la traducción legalizada por el CTPCBA debe apostillarse, Cancillería emite solo en formato electrónico (PDF único con firma digital).',
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Dónde amplío la información según el nivel?',
      a: 'Para detalle operativo de universitarios: vea “Traducción pública de título universitario y certificado analítico”. Para secundarios/terciarios: “Traducción pública de título secundario y analítico”.',
    },
    {
      q: '¿Cuándo legaliza el CTPCBA?',
      a: 'Cuando la institución lo solicita. La legalización certifica la firma y el sello de la traductora, no el contenido.',
    },
    {
      q: '¿Publican precios o plazos?',
      a: 'No. Los precios propios no se publican. Puede consultar aranceles mínimos orientativos del CTPCBA y solicitar cotización por el formulario.',
    },
    {
      q: '¿Quién tramita la apostilla?',
      a: 'El/la cliente por TAD o Colegio de Escribanos. Si la legalización del CTPCBA es digital y se requiere apostilla, se emite solo en formato electrónico (PDF único).',
    },
  ],
  sourcesTitle: 'Fuentes oficiales',
  sources: [
    { href: 'https://cgest.cancilleria.gob.ar/es/01-sobre-la-apostilla', text: 'CGEST — Sobre la apostilla (cortes académicos y e‑apostilla)' },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Cancillería — Apostilla / Legalización con validez internacional (TAD)',
    },
  ],
  crossTitle: 'Lea también',
  crossA: 'Títulos universitarios y analíticos — traducción pública EN↔ES',
  crossALink: '/traduccion-titulo-universitario-analitico',
  crossB: 'Título secundario y analítico — traducción pública EN↔ES',
  crossBLink: '/traduccion-titulo-secundario-analitico',
  costLinkText: 'Costos y ejemplo con aranceles mínimos CTPCBA',
  costLink: '/cuanto-cuesta-traduccion-publica',
  updated: `Actualizado: ${UPDATED_MONTH}`,
  cta: 'Solicitar cotización gratuita',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Degree and transcript translation to study abroad',
  intro:
    'For degrees, transcripts and syllabi to be used outside Argentina, the typical chain is: 1) prior educational legalizations (per issuance date and level); 2) apostille of the ORIGINAL; 3) EN↔ES sworn translation; 4) CTPCBA legalization; 5) apostille of the translation if the destination requires it. Always confirm the recipient’s instructions.',
  chainTitle: 'Process overview',
  chain: [
    'Prior educational legalizations where applicable.',
    'Apostille of the ORIGINAL (MFA TAD or Notaries Association).',
    'EN↔ES sworn translation by a licensed sworn translator.',
    'CTPCBA legalization of the translator’s signature and seal.',
    'Apostille of the translation when requested (electronic format, single PDF where the legalization is digital).',
  ],
  cutoffsTitle: 'Cut‑off dates (Argentine academic documents)',
  cutoffsLead:
    'Per MFA (CGEST), the following prior legalizations apply before apostille:',
  tableHeadA: 'Level',
  tableHeadB: 'Issued before',
  tableHeadC: 'Since',
  tableHeadD: 'Prior legalization',
  rowUni: 'University',
  rowUniBefore: '01/01/2012',
  rowUniSince: '01/01/2012',
  rowUniReq:
    'Before 2012: Ministry of the Interior. Since 2012: Directorate of University Management & Oversight (Min. of Education, via the university).',
  rowSec: 'Secondary / Tertiary',
  rowSecBefore: '01/01/2010',
  rowSecSince: '01/01/2010',
  rowSecReq: 'Before 2010: Ministry of the Interior. Since 2010: Provincial Ministry of Education of issuance.',
  tipsTitle: 'Recommendations for foreign universities',
  tips: [
    'Confirm submission format (digitally‑signed files vs paper, number of copies, additional seals).',
    'For foreign documents, obtain apostille/validation in the country of origin; then translate in Argentina and, if requested, legalize at CTPCBA.',
    'If a CTPCBA‑digitally‑legalized translation needs an apostille, the MFA issues it only in electronic form (single PDF with digital signature).',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Where can I read more by level?',
      a: 'For university specifics, see “Sworn translation of university degrees and transcripts”. For secondary/tertiary, see “Sworn translation of secondary diplomas and transcripts”.',
    },
    { q: 'When is CTPCBA legalization used?', a: 'When required by the institution. It certifies the translator’s signature/seal, not the content.' },
    {
      q: 'Do you publish prices or timelines?',
      a: 'No. Personal prices are not published. You can consult CTPCBA orientative tariffs and request a quote via the form.',
    },
    { q: 'Who handles the apostille?', a: 'The client via TAD/Notaries. For CTPCBA digital legalizations, MFA apostilles are electronic, single PDF.' },
  ],
  sourcesTitle: 'Official sources',
  sources: [
    { href: 'https://cgest.cancilleria.gob.ar/es/01-sobre-la-apostilla', text: 'CGEST — About the apostille (cut‑offs and e‑apostille)' },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'MFA — Apostille / International Legalization (TAD)',
    },
  ],
  crossTitle: 'You may also like',
  crossA: 'University degrees and transcripts — sworn EN↔ES',
  crossALink: '/traduccion-titulo-universitario-analitico',
  crossB: 'Secondary diploma and transcript — sworn EN↔ES',
  crossBLink: '/traduccion-titulo-secundario-analitico',
  costLinkText: 'Costs and example with CTPCBA minimums',
  costLink: '/cuanto-cuesta-traduccion-publica',
  updated: `Updated: ${UPDATED_MONTH_EN}`,
  cta: 'Request a free quote',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function TraduccionTituloAnaliticoEstudiarExteriorContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;
  const url =
    'https://www.ml-traducciones.com/traduccion-titulo-analitico-estudiar-exterior';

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />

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

      <h2 className="heading-3 mt-10">{t.chainTitle}</h2>
      <ol className="list-decimal pl-6 text-gray-700">
        {t.chain.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ol>

      <h2 className="heading-3 mt-10">{t.cutoffsTitle}</h2>
      <p className="text-gray-700">{t.cutoffsLead}</p>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-2 border-b">{t.tableHeadA}</th>
              <th className="text-left p-2 border-b">{t.tableHeadB}</th>
              <th className="text-left p-2 border-b">{t.tableHeadC}</th>
              <th className="text-left p-2 border-b">{t.tableHeadD}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border-b">{t.rowUni}</td>
              <td className="p-2 border-b">{t.rowUniBefore}</td>
              <td className="p-2 border-b">{t.rowUniSince}</td>
              <td className="p-2 border-b">{t.rowUniReq}</td>
            </tr>
            <tr>
              <td className="p-2 border-b">{t.rowSec}</td>
              <td className="p-2 border-b">{t.rowSecBefore}</td>
              <td className="p-2 border-b">{t.rowSecSince}</td>
              <td className="p-2 border-b">{t.rowSecReq}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="heading-3 mt-10">{t.tipsTitle}</h2>
      <ul className="list-disc pl-6">
        {t.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      <div className="mt-8 text-sm text-gray-600">{t.updated}</div>

      <div className="mt-10">
        <a href="/#contact" className="btn-primary">
          {t.cta}
        </a>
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
          <Link className="text-sunflower-700 underline" href={t.costLink}>
            {t.costLinkText}
          </Link>
        </li>
      </ul>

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
    </article>
  );
}

