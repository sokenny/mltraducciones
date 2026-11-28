/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const UPDATED_MONTH = 'noviembre 2026';
const UPDATED_MONTH_EN = 'November 2026';
const PUBLISHED_ISO = '2026-11-28';

const ES = {
  h1: 'Apostilla, traducción pública y legalización CTPCBA: el orden correcto del trámite',
  intro:
    'Guía práctica paso a paso para documentos argentinos que van al exterior y para traducciones públicas EN↔ES. Según el Colegio de Escribanos de CABA y la Cancillería (TAD), el orden correcto es: 1) apostillar el ORIGINAL argentino; 2) realizar la traducción pública (incluyendo la apostilla previa en el texto); 3) legalizar la firma y el sello de la traductora en el CTPCBA; 4) apostillar la traducción si el país de destino lo solicita. Importante: la legalización del CTPCBA certifica la firma y el sello del/de la traductor/a, no el contenido.',
  orderTitle: 'Orden del trámite (Argentina → exterior)',
  step1: '1) Apostille del ORIGINAL argentino',
  step1Body:
    'La apostilla certifica la firma de la autoridad que emitió el documento público argentino. Se tramita en la Cancillería (vía TAD) o en Colegios de Escribanos autorizados. Si el documento fue emitido en soporte papel sin firma digital, verifique si requiere legalizaciones previas (p. ej., Ministerio del Interior).',
  step2: '2) Traducción pública (EN↔ES) del ORIGINAL apostillado',
  step2Body:
    'Una vez apostillado el ORIGINAL, se realiza la traducción pública por traductor/a público/a matriculado/a. La traducción debe reproducir las legalizaciones previas (incluida la apostilla) con sus datos de verificación.',
  step3: '3) Legalización CTPCBA de firma y sello de la traductora',
  step3Body:
    'El CTPCBA certifica la autenticidad de la firma y del sello del/de la traductor/a público/a. No certifica los hechos del documento ni su contenido. La legalización puede ser digital (archivo PDF con firma digital) u ológrafa (en papel).',
  step4: '4) Apostilla de la traducción cuando el destino lo exige',
  step4Body:
    'Según Cancillería, las traducciones certificadas por el CTPCBA (o el CPBA) se apostillan únicamente en formato electrónico con firma digital, adjuntando en un solo PDF la integridad del documento (fuente + traducción + legalización). El ORIGINAL debe estar previamente apostillado o legalizado con validez internacional.',
  academicTitle: 'Documentación académica: legalizaciones previas según fecha de emisión',
  academicLead:
    'Para títulos/analíticos argentinos, la Cancillería distingue fechas de corte para legalizaciones previas:',
  academicTableHeadA: 'Nivel',
  academicTableHeadB: 'Emitidos antes de',
  academicTableHeadC: 'Emitidos desde',
  academicTableHeadD: 'Requisito previo de legalización',
  academicRowUni: 'Universitarios',
  academicRowUniBefore: '01/01/2012',
  academicRowUniSince: '01/01/2012',
  academicRowUniReq:
    'Antes de 2012: Ministerio del Interior. Desde 2012: Dirección de Gestión y Fiscalización Universitaria (Ministerio de Educación) por canal de la universidad.',
  academicRowSec: 'Secundarios / Terciarios',
  academicRowSecBefore: '01/01/2010',
  academicRowSecSince: '01/01/2010',
  academicRowSecReq:
    'Antes de 2010: Ministerio del Interior. Desde 2010: Ministerio de Educación de la provincia emisora.',
  scenariosTitle: 'Escenarios típicos y orden sugerido',
  scenarios: [
    {
      k: 'esc1',
      name: 'Partida argentina para uso en el exterior',
      order:
        'Apostillar ORIGINAL (TAD o Colegio de Escribanos) → Traducción pública → Legalización CTPCBA → (si corresponde) Apostilla electrónica de la traducción (PDF único).',
    },
    {
      k: 'esc2',
      name: 'Título universitario argentino para convalidación afuera',
      order:
        'Legalizaciones previas (según año) → Apostillar ORIGINAL → Traducción pública → Legalización CTPCBA → (si corresponde) Apostilla electrónica de la traducción.',
    },
    {
      k: 'esc3',
      name: 'Antecedentes penales (RNR) para visa',
      order:
        'Apostillar ORIGINAL digital (RNR) → Traducción pública → Legalización CTPCBA → (si corresponde) Apostilla electrónica de la traducción.',
    },
  ],
  errorsTitle: 'Errores comunes a evitar',
  errors: [
    'Traducir antes de apostillar el ORIGINAL: el orden correcto es apostilla → traducción → legalización CTPCBA.',
    'Pedir a la traductora que “consiga la apostilla”: la apostilla siempre la tramita el/la cliente ante Cancillería/TAD o Colegio de Escribanos.',
    'Presentar al exterior la legalización del CTPCBA en papel cuando el receptor exige archivo con firma digital: verifique formato requerido.',
    'Intentar apostillar una traducción sin que el ORIGINAL tenga apostilla/legalización internacional: Cancillería lo exige expresamente.',
    'No integrar en un único PDF la traducción legalizada (cuando el Colegio usa firma digital): Cancillería requiere un solo archivo con todo.',
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Quién tramita la apostilla?',
      a: 'La apostilla la tramita el/la cliente ante la Cancillería (vía TAD) o ante el Colegio de Escribanos competente. La traductora no comercializa apostillas.',
    },
    {
      q: '¿Qué certifica la legalización del CTPCBA?',
      a: 'Certifica la autenticidad de la firma y del sello del/de la traductor/a público/a. No certifica el contenido ni los hechos del documento.',
    },
    {
      q: '¿Cuándo debo apostillar la traducción?',
      a: 'Solo si el organismo de destino lo exige. En ese caso, si la legalización del CTPCBA es digital, se apostilla exclusivamente en formato electrónico, en un único PDF.',
    },
    {
      q: '¿Debo legalizar en el CTPCBA siempre?',
      a: 'Depende del organismo receptor. Muchas instituciones lo piden. Verifique su instructivo; si lo exigen, se gestiona la legalización de firma y sello en el CTPCBA.',
    },
    {
      q: '¿Publican aranceles o plazos de TAD?',
      a: 'No. No se publican importes ni plazos de TAD. Consulte siempre las páginas oficiales para requisitos y procedimientos vigentes.',
    },
  ],
  sourcesTitle: 'Fuentes oficiales (consúltelas para requisitos vigentes)',
  sources: [
    {
      href: 'https://www.colegio-escribanos.org.ar/apostillas/',
      text: 'Colegio de Escribanos de CABA — Apostillas',
    },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Cancillería — Apostilla / Legalización con validez internacional (TAD)',
    },
    {
      href: 'https://www.traductores.org.ar/matriculados/legalizaciones/',
      text: 'CTPCBA — Legalizaciones (qué se certifica, modalidades digital/ológrafa)',
    },
    {
      href: 'https://cgest.cancilleria.gob.ar/es/01-sobre-la-apostilla',
      text: 'Cancillería (CGEST) — Fechas de corte académicas y apostilla electrónica',
    },
  ],
  crossTitle: 'Lea también',
  crossA: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Traducción pública de título universitario y analítico',
  crossBLink: '/traduccion-titulo-universitario-analitico',
  crossC: 'Pasaporte, DNI e identidad — traducción pública',
  crossCLink: '/traduccion-pasaporte-dni-identidad',
  updated: `Actualizado: ${UPDATED_MONTH}`,
  cta: 'Solicitar cotización gratuita',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Apostille, sworn translation and CTPCBA legalization: the correct order of steps',
  intro:
    'A practical step‑by‑step guide for Argentine documents to be used abroad and EN↔ES sworn translations. According to the Buenos Aires Notaries Association and the Ministry of Foreign Affairs (TAD), the correct order is: 1) apostille the ORIGINAL; 2) produce the sworn translation (including the apostille details); 3) CTPCBA legalization of the translator’s signature and seal; 4) apostille the translation if required by the foreign recipient. Note: CTPCBA legalizes the signature/seal, not the content.',
  orderTitle: 'Order of steps (Argentina → abroad)',
  step1: '1) Apostille of the ORIGINAL',
  step1Body:
    'The apostille certifies the signature of the public authority that issued the Argentine document. It is processed via the MFA’s TAD platform or authorized Notaries Associations. Paper documents without digital signature may need prior legalizations (e.g., Ministry of the Interior).',
  step2: '2) Sworn translation (EN↔ES) of the apostilled ORIGINAL',
  step2Body:
    'Once the ORIGINAL is apostilled, a licensed sworn translator produces the translation, reproducing prior legalizations (including the apostille) with their verification data.',
  step3: '3) CTPCBA legalization of the translator’s signature and seal',
  step3Body:
    'CTPCBA certifies the authenticity of the translator’s signature and seal. It does not certify the facts stated in the document. Legalization can be digital (PDF with digital signature) or on paper.',
  step4: '4) Apostille of the translation when required by the recipient',
  step4Body:
    'Per the MFA, translations certified by CTPCBA/CPBA are apostilled only in electronic form with digital signature, attaching a single PDF that contains the complete document (source + translation + legalization). The ORIGINAL must already bear an apostille or international legalization.',
  academicTitle: 'Academic records: prior legalizations by issuance date',
  academicLead:
    'For Argentine degrees/transcripts, the MFA sets cut‑off dates for prior legalizations:',
  academicTableHeadA: 'Level',
  academicTableHeadB: 'Issued before',
  academicTableHeadC: 'Issued since',
  academicTableHeadD: 'Required prior legalization',
  academicRowUni: 'University',
  academicRowUniBefore: '01/01/2012',
  academicRowUniSince: '01/01/2012',
  academicRowUniReq:
    'Before 2012: Ministry of the Interior. Since 2012: Directorate of University Management & Oversight (Ministry of Education) via the university.',
  academicRowSec: 'Secondary / Tertiary',
  academicRowSecBefore: '01/01/2010',
  academicRowSecSince: '01/01/2010',
  academicRowSecReq:
    'Before 2010: Ministry of the Interior. Since 2010: Provincial Ministry of Education of issuance.',
  scenariosTitle: 'Typical scenarios and suggested order',
  scenarios: [
    {
      k: 'esc1',
      name: 'Argentine vital record for use abroad',
      order:
        'Apostille ORIGINAL (TAD or Notaries Association) → Sworn translation → CTPCBA legalization → (if applicable) Electronic apostille of the translation (single PDF).',
    },
    {
      k: 'esc2',
      name: 'Argentine university degree for recognition abroad',
      order:
        'Prior legalizations (by year) → Apostille ORIGINAL → Sworn translation → CTPCBA legalization → (if applicable) Electronic apostille of the translation.',
    },
    {
      k: 'esc3',
      name: 'Criminal record certificate (RNR) for visas',
      order:
        'Apostille ORIGINAL (digital RNR) → Sworn translation → CTPCBA legalization → (if applicable) Electronic apostille of the translation.',
    },
  ],
  errorsTitle: 'Common mistakes to avoid',
  errors: [
    'Translating before apostilling the ORIGINAL — correct order is apostille → translation → CTPCBA legalization.',
    'Asking the translator to “get the apostille” — apostilles are always processed by the client with the MFA (TAD) or Notaries Associations.',
    'Submitting a CTPCBA paper legalization when the recipient requires digitally‑signed files — confirm the required format.',
    'Trying to apostille a translation when the ORIGINAL lacks apostille/international legalization — the MFA requires it.',
    'Failing to combine the legalized translation into a single PDF (when the Translators’ Association uses digital signature) — the MFA requires a single file.',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Who processes the apostille?',
      a: 'The client does — via the MFA’s TAD platform or a Notaries Association. The translator does not sell apostille services.',
    },
    {
      q: 'What does CTPCBA legalization certify?',
      a: 'The authenticity of the sworn translator’s signature and seal. It does not certify the facts stated in the document.',
    },
    {
      q: 'When should I apostille the translation?',
      a: 'Only when the recipient requires it. If CTPCBA issues a digital legalization, the translation is apostilled only in electronic form as a single PDF.',
    },
    {
      q: 'Is CTPCBA legalization always required?',
      a: 'It depends on the receiving institution. Many request it. Check their instructions; if required, CTPCBA will legalize the translator’s signature and seal.',
    },
    {
      q: 'Do you publish TAD fees or timelines?',
      a: 'No. Fees or processing times for TAD are not published here. Always check official pages for current requirements.',
    },
  ],
  sourcesTitle: 'Official sources (check current requirements)',
  sources: [
    {
      href: 'https://www.colegio-escribanos.org.ar/apostillas/',
      text: 'Buenos Aires Notaries Association — Apostilles',
    },
    {
      href: 'https://www.cancilleria.gob.ar/es/servicios/apostilla-legalizacion-con-validez-internacional-tad',
      text: 'Ministry of Foreign Affairs — Apostille / International Legalization (TAD)',
    },
    {
      href: 'https://www.traductores.org.ar/matriculados/legalizaciones/',
      text: 'CTPCBA — Legalizations (what is certified; digital vs paper)',
    },
    {
      href: 'https://cgest.cancilleria.gob.ar/es/01-sobre-la-apostilla',
      text: 'MFA (CGEST) — Academic cut‑off dates and e‑apostille',
    },
  ],
  crossTitle: 'You may also like',
  crossA: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Sworn translation of university degrees and transcripts',
  crossBLink: '/traduccion-titulo-universitario-analitico',
  crossC: 'Passports, IDs — sworn translation',
  crossCLink: '/traduccion-pasaporte-dni-identidad',
  updated: `Updated: ${UPDATED_MONTH_EN}`,
  cta: 'Request a free quote',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function ApostillaTraduccionLegalizacionOrdenContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;

  const url =
    'https://www.ml-traducciones.com/apostilla-traduccion-publica-legalizacion-orden';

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

      <h2 className="heading-3 mt-10">{t.orderTitle}</h2>
      <h3 className="heading-4 mt-6">{t.step1}</h3>
      <p className="text-gray-700">{t.step1Body}</p>
      <h3 className="heading-4 mt-4">{t.step2}</h3>
      <p className="text-gray-700">{t.step2Body}</p>
      <h3 className="heading-4 mt-4">{t.step3}</h3>
      <p className="text-gray-700">{t.step3Body}</p>
      <h3 className="heading-4 mt-4">{t.step4}</h3>
      <p className="text-gray-700">{t.step4Body}</p>

      <h2 className="heading-3 mt-10">{t.academicTitle}</h2>
      <p className="text-gray-700">{t.academicLead}</p>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-2 border-b">{t.academicTableHeadA}</th>
              <th className="text-left p-2 border-b">{t.academicTableHeadB}</th>
              <th className="text-left p-2 border-b">{t.academicTableHeadC}</th>
              <th className="text-left p-2 border-b">{t.academicTableHeadD}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border-b">{t.academicRowUni}</td>
              <td className="p-2 border-b">{t.academicRowUniBefore}</td>
              <td className="p-2 border-b">{t.academicRowUniSince}</td>
              <td className="p-2 border-b">{t.academicRowUniReq}</td>
            </tr>
            <tr>
              <td className="p-2 border-b">{t.academicRowSec}</td>
              <td className="p-2 border-b">{t.academicRowSecBefore}</td>
              <td className="p-2 border-b">{t.academicRowSecSince}</td>
              <td className="p-2 border-b">{t.academicRowSecReq}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="heading-3 mt-10">{t.scenariosTitle}</h2>
      <ul className="list-disc pl-6">
        {t.scenarios.map((s) => (
          <li key={s.k}>
            <span className="font-semibold">{s.name}:</span> {s.order}
          </li>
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

