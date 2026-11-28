/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const UPDATED_MONTH = 'noviembre 2026';
const UPDATED_MONTH_EN = 'November 2026';
const PUBLISHED_ISO = '2026-11-28';

const ES = {
  h1: 'Traducción de documentos extranjeros al español para uso en la Argentina',
  intro:
    'Si su documento fue emitido en el exterior (en inglés) y debe presentarlo ante organismos argentinos, lo habitual es: 1) apostilla (o legalización consular si el país no es parte del Convenio de La Haya) en el país de origen; 2) traducción pública en la Argentina (EN→ES) por traductor/a público/a matriculado/a; 3) legalización del CTPCBA si el organismo local lo requiere. Verifique siempre los requisitos del destinatario.',
  tableTitle: 'Orden general sugerido por tipo de documento',
  tableHeadA: 'Documento',
  tableHeadB: 'Paso 1 (país de origen)',
  tableHeadC: 'Paso 2 (Argentina)',
  tableHeadD: 'Paso 3 (si el organismo lo pide)',
  rows: [
    {
      k: 'r1',
      doc: 'Partida de nacimiento / matrimonio extranjera',
      p1: 'Apostilla/validación en el país emisor',
      p2: 'Traducción pública EN→ES',
      p3: 'Legalización CTPCBA',
    },
    {
      k: 'r2',
      doc: 'Títulos / analíticos / certificados académicos',
      p1: 'Apostilla/validación en el país emisor',
      p2: 'Traducción pública EN→ES',
      p3: 'Legalización CTPCBA',
    },
    {
      k: 'r3',
      doc: 'Sentencias / documentos judiciales',
      p1: 'Apostilla/validación en el país emisor',
      p2: 'Traducción pública EN→ES',
      p3: 'Legalización CTPCBA',
    },
    {
      k: 'r4',
      doc: 'Constancias laborales / bancarias',
      p1: 'Apostilla/validación en el país emisor',
      p2: 'Traducción pública EN→ES',
      p3: 'Legalización CTPCBA (según organismo)',
    },
  ],
  dniOptionTitle: 'DNI con Opción de Nacionalidad Argentina',
  dniOptionText:
    'Para el trámite de DNI por Opción de Nacionalidad Argentina, la partida extranjera (por ejemplo, la partida de nacimiento) se presenta apostillada/legalizada en el país de origen y traducida al español por traductor/a público/a argentino/a. Según el caso, el organismo puede solicitar legalización CTPCBA. Consulte la guía oficial.',
  dniOptionLinkText: 'Guía oficial — Opción de Nacionalidad Argentina (Argentina.gob.ar)',
  dniOptionLink: 'https://www.argentina.gob.ar/servicio/tramitar-el-dni-con-la-opcion-de-nacionalidad-argentina',
  tipsTitle: 'Recomendaciones prácticas',
  tips: [
    'Consulte siempre con el organismo receptor qué formato exige (digital con firma, papel, copias certificadas) y si requiere legalización CTPCBA.',
    'Solicite la apostilla/validación en el país de origen antes de viajar, cuando sea posible.',
    'Para documentos digitales con firma electrónica/validación, incluya la página o el código de verificación.',
    'La traducción pública no reemplaza trámites de reconocimiento, convalidación o inscripción local: son gestiones diferentes.',
  ],
  errorsTitle: 'Errores comunes',
  errors: [
    'Traer documentos sin apostilla/validación consular cuando corresponde.',
    'Pedir “traducción jurada” extranjera para un trámite argentino (en Argentina la figura es traducción pública).',
    'Omitir la legalización del CTPCBA cuando el organismo la solicita.',
    'Asumir que un PDF impreso con firma digital sirve como “original” si el organismo pide archivo con firma digital verificable.',
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿La traducción pública argentina sirve para universidades y juzgados?',
      a: 'Sí, suele admitirse. Sin embargo, cada institución fija sus reglas (formato, copias, legalización CTPCBA, etc.). Verifique siempre con el receptor.',
    },
    {
      q: '¿Cómo sé si necesito apostilla o legalización consular?',
      a: 'Depende de si el país emisor integra el Convenio de La Haya. Si no lo integra, corresponde legalización consular. Consulte con la autoridad de origen.',
    },
    {
      q: '¿Se puede apostillar la traducción en la Argentina?',
      a: 'Si el organismo lo requiere y la traducción fue legalizada digitalmente por el CTPCBA/CPBA, la apostilla se emite solo en formato electrónico (PDF único), según Cancillería.',
    },
    {
      q: '¿Publican precios o plazos oficiales?',
      a: 'No. No se publican importes ni plazos de TAD. Cotizaciones de traducción sin cargo vía formulario.',
    },
  ],
  sourcesTitle: 'Fuentes oficiales',
  sources: [
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Cancillería — Apostilla / Legalización con validez internacional (TAD)',
    },
    {
      href: 'https://www.colegio-escribanos.org.ar/apostillas/',
      text: 'Colegio de Escribanos de CABA — Apostillas',
    },
    {
      href: 'https://www.argentina.gob.ar/servicio/tramitar-el-dni-con-la-opcion-de-nacionalidad-argentina',
      text: 'Argentina.gob.ar — DNI con Opción de Nacionalidad Argentina',
    },
  ],
  crossTitle: 'Lea también',
  crossA: 'Partidas de nacimiento y matrimonio — traducción pública',
  crossALink: '/traduccion-partida-nacimiento-matrimonio',
  crossB: 'Traducción pública de documentos laborales y bancarios',
  crossBLink: '/traduccion-documentos-laborales-bancarios',
  crossC: 'Convalidación/revalidación: título extranjero → español',
  crossCLink: '/traduccion-convalidacion-titulo-extranjero',
  updated: `Actualizado: ${UPDATED_MONTH}`,
  cta: 'Solicitar cotización gratuita',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Translating foreign documents into Spanish for use in Argentina',
  intro:
    'For documents issued abroad (in English) to be filed in Argentina, the usual path is: 1) apostille (or consular legalization if the country is not a Hague member) in the country of origin; 2) EN→ES sworn translation in Argentina by a licensed sworn translator; 3) CTPCBA legalization when required by the local authority. Always check the recipient’s requirements.',
  tableTitle: 'General order by document type',
  tableHeadA: 'Document',
  tableHeadB: 'Step 1 (country of origin)',
  tableHeadC: 'Step 2 (Argentina)',
  tableHeadD: 'Step 3 (if required)',
  rows: [
    {
      k: 'r1',
      doc: 'Foreign birth / marriage certificate',
      p1: 'Apostille/validation in country of origin',
      p2: 'Sworn translation EN→ES',
      p3: 'CTPCBA legalization',
    },
    {
      k: 'r2',
      doc: 'Degrees / transcripts / academic certificates',
      p1: 'Apostille/validation in country of origin',
      p2: 'Sworn translation EN→ES',
      p3: 'CTPCBA legalization',
    },
    {
      k: 'r3',
      doc: 'Court judgments / judicial documents',
      p1: 'Apostille/validation in country of origin',
      p2: 'Sworn translation EN→ES',
      p3: 'CTPCBA legalization',
    },
    {
      k: 'r4',
      doc: 'Employment / banking certificates',
      p1: 'Apostille/validation in country of origin',
      p2: 'Sworn translation EN→ES',
      p3: 'CTPCBA legalization (per recipient)',
    },
  ],
  dniOptionTitle: 'DNI via Argentine Nationality Option',
  dniOptionText:
    'For DNI applications under the Nationality Option procedure, the foreign vital record (e.g., birth certificate) must be apostilled/legalized in the country of origin and translated into Spanish by an Argentine sworn translator. Some authorities may require CTPCBA legalization. See the official guide.',
  dniOptionLinkText: 'Official guide — Nationality Option (Argentina.gob.ar)',
  dniOptionLink: 'https://www.argentina.gob.ar/servicio/tramitar-el-dni-con-la-opcion-de-nacionalidad-argentina',
  tipsTitle: 'Practical tips',
  tips: [
    'Ask the recipient which format they require (digitally signed files, paper, certified copies) and whether CTPCBA legalization is needed.',
    'When possible, request the apostille/validation in the country of origin before you travel.',
    'For digitally signed/verified documents, include the verification page or code.',
    'A sworn translation does not replace recognition/convalidation/registration procedures — those are separate steps.',
  ],
  errorsTitle: 'Common mistakes',
  errors: [
    'Submitting documents without apostille/consular validation when required.',
    'Requesting a foreign “sworn translation” for an Argentine filing (in Argentina it is “traducción pública”).',
    'Omitting CTPCBA legalization when the recipient requires it.',
    'Assuming a printed copy of a digitally signed PDF is valid when the institution requires a digitally signed file.',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Are Argentine sworn translations accepted by universities and courts?',
      a: 'Often yes, but each institution sets its own rules (format, copies, CTPCBA legalization, etc.). Always confirm with the recipient.',
    },
    {
      q: 'How do I know if I need an apostille or consular legalization?',
      a: 'It depends on whether the issuing country is party to the Hague Convention. If not, consular legalization applies. Check with the issuing authority.',
    },
    {
      q: 'Can the translation be apostilled in Argentina?',
      a: 'If the recipient requires it and the translation was digitally legalized by CTPCBA/CPBA, the MFA will apostille only in electronic form (single PDF), per official guidance.',
    },
    {
      q: 'Do you publish official fees or timelines?',
      a: 'No. We do not publish TAD fees or timelines. Translation quotes are free via the form.',
    },
  ],
  sourcesTitle: 'Official sources',
  sources: [
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Ministry of Foreign Affairs — Apostille / International Legalization (TAD)',
    },
    {
      href: 'https://www.colegio-escribanos.org.ar/apostillas/',
      text: 'Buenos Aires Notaries Association — Apostilles',
    },
    {
      href: 'https://www.argentina.gob.ar/servicio/tramitar-el-dni-con-la-opcion-de-nacionalidad-argentina',
      text: 'Argentina.gob.ar — DNI via Nationality Option',
    },
  ],
  crossTitle: 'You may also like',
  crossA: 'Birth and marriage certificates — sworn translation',
  crossALink: '/traduccion-partida-nacimiento-matrimonio',
  crossB: 'Employment and banking documents — sworn translation',
  crossBLink: '/traduccion-documentos-laborales-bancarios',
  crossC: 'Recognition in Argentina: foreign degree → Spanish',
  crossCLink: '/traduccion-convalidacion-titulo-extranjero',
  updated: `Updated: ${UPDATED_MONTH_EN}`,
  cta: 'Request a free quote',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function TraduccionDocumentosExtranjerosArgentinaContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;

  const url =
    'https://www.ml-traducciones.com/traduccion-documentos-extranjeros-argentina';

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
              <th className="text-left p-2 border-b">{t.tableHeadD}</th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.k}>
                <td className="p-2 border-b">{r.doc}</td>
                <td className="p-2 border-b">{r.p1}</td>
                <td className="p-2 border-b">{r.p2}</td>
                <td className="p-2 border-b">{r.p3}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="heading-3 mt-10">{t.dniOptionTitle}</h2>
      <p className="text-gray-700">{t.dniOptionText}</p>
      <p className="mt-2">
        <a
          href={t.dniOptionLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sunflower-700 underline"
        >
          {t.dniOptionLinkText}
        </a>
      </p>

      <h2 className="heading-3 mt-10">{t.tipsTitle}</h2>
      <ul className="list-disc pl-6">
        {t.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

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

