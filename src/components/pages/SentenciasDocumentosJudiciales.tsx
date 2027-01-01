/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const ES = {
  h1: 'Traducción pública de sentencias y documentos judiciales (inglés ↔ español)',
  intro:
    'Traducción pública EN↔ES de documentación judicial: sentencias, resoluciones, exhortos, oficios y piezas de expediente. Se trabaja tanto con fallos y actuaciones argentinas que deben presentarse en el exterior como con documentos judiciales emitidos en inglés para uso en Argentina. Firma y sello de traductora pública matriculada (CTPCBA).',
  docsTitle: 'Qué documentos judiciales se traducen',
  docsList: [
    'Sentencias y fallos (civiles, comerciales, laborales u otros, según el caso).',
    'Resoluciones interlocutorias y providencias.',
    'Exhortos y cartas rogatorias.',
    'Oficios, cédulas y notificaciones judiciales.',
    'Piezas de expediente, demandas, contestaciones y documentación procesal conexa.',
  ],
  scopeNote:
    'Esta guía abarca documentación judicial en general. Si tu trámite es muy específico, indicá el organismo de destino al cotizar para orientar formato y legalizaciones.',
  whenTitle: '¿Cuándo se necesita traducción pública?',
  whenList: [
    'Presentar una sentencia o actuación argentina ante un organismo, tribunal o autoridad del exterior.',
    'Acompañar un exhorto o documentación procesal en un trámite internacional.',
    'Usar en Argentina un documento judicial emitido en inglés (con la apostilla o legalización que corresponda en origen).',
    'Gestiones ante escribanos, registros o entidades que exigen traducción pública con firma y sello.',
  ],
  orderAbroadTitle: 'Documento argentino para uso en el exterior: orden sugerido',
  orderAbroadSteps: [
    'Apostilla o legalización del ORIGINAL ante la autoridad competente (en Argentina, según el tipo de documento: Cancillería TAD u otro canal aplicable). La apostilla la gestiona el cliente; no se ofrece como servicio.',
    'Traducción pública al inglés (o del inglés al español, según el sentido del trámite).',
    'Legalización CTPCBA de la firma y del sello de la traductora, si el receptor la pide.',
  ],
  orderLocalTitle: 'Documento judicial extranjero para uso en Argentina',
  orderLocalBody:
    'En general: 1) apostilla o legalización consular del ORIGINAL en el país emisor (según tratados); 2) traducción pública al español por traductora/or pública/o argentina/o matriculada/o; 3) legalización CTPCBA cuando el juzgado, escribano u organismo local la exige. Las traducciones hechas en el exterior suelen necesitar ratificación local: conviene confirmar con el receptor.',
  ctpcbaNote:
    'La legalización del CTPCBA certifica la firma y el sello de la traductora, no el contenido ni los efectos jurídicos de la sentencia. Puede ser digital (con verificación online) u ológrafa (papel).',
  quoteTitle: 'Cómo cotizar un expediente o sentencia',
  quoteBody:
    'Enviá escaneos o PDFs legibles de todas las fojas a traducir (y de apostillas/legalizaciones si existen). Indicá país y organismo de destino, si necesitás legalización CTPCBA y si hay urgencia. La cotización es sin cargo; los honorarios siguen los aranceles mínimos sugeridos por el CTPCBA. Los expedientes extensos impactan en la cantidad de fojas.',
  disclaimer:
    'No se brinda asesoramiento jurídico ni se garantiza la aceptación por tribunales u organismos. Confirmá siempre los requisitos del receptor.',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Se traduce el expediente completo o solo la sentencia?',
      a: 'Depende de lo que pida el organismo. Algunas presentaciones requieren solo el fallo; otras, oficios, exhortos o piezas adicionales. Enviá lo que te solicitaron para cotizar con precisión.',
    },
    {
      q: '¿Hace falta apostilla además de la traducción?',
      a: 'A menudo sí, sobre el ORIGINAL, cuando el documento viaja al exterior o llega desde el exterior. La apostilla la emite la autoridad competente y la gestiona el cliente.',
    },
    {
      q: '¿La legalización CTPCBA valida el fallo?',
      a: 'No. Solo autentica la firma y el sello de la traductora pública respecto de la traducción.',
    },
    {
      q: '¿Qué opción elijo en el formulario de cotización?',
      a: 'Seleccioná “Documentos Judiciales”. Si el paquete también incluye partidas u otros papeles, aclaralo en el mensaje.',
    },
  ],
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná “Documentos Judiciales”.',
  crossTitle: 'También puede interesarte',
  crossA: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Traducción pública de poderes y estatutos societarios',
  crossBLink: '/traduccion-poderes-estatutos-societarios',
  crossC: 'Traducción pública de contratos',
  crossCLink: '/traduccion-contratos',
  crossD: '¿Cuánto cuesta una traducción pública?',
  crossDLink: '/cuanto-cuesta-traduccion-publica',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Sworn translation of judgments and court documents (English ↔ Spanish)',
  intro:
    'EN↔ES sworn translation of court documents: judgments, rulings, letters rogatory, court orders/official letters and case-file papers. Covers Argentine decisions and filings for use abroad, as well as English-language judicial documents for use in Argentina. Signature and seal of a CTPCBA-licensed sworn translator.',
  docsTitle: 'Court documents commonly translated',
  docsList: [
    'Judgments and decisions (civil, commercial, labour or other, as applicable).',
    'Interlocutory rulings and procedural orders.',
    'Letters rogatory / judicial exhorts.',
    'Official court letters, notices and notifications.',
    'Case-file extracts, claims, answers and related procedural papers.',
  ],
  scopeNote:
    'This guide covers court documentation in general. If your filing is highly specific, note the receiving authority when requesting a quote so format and legalizations can be aligned.',
  whenTitle: 'When is a sworn translation needed?',
  whenList: [
    'Filing an Argentine judgment or court act before a foreign authority or court.',
    'Supporting letters rogatory or procedural documents in an international matter.',
    'Using in Argentina a judicial document issued in English (with the apostille or legalization required in the country of origin).',
    'Filings before notaries, registries or bodies that require a sworn translation with signature and seal.',
  ],
  orderAbroadTitle: 'Argentine document for use abroad: suggested order',
  orderAbroadSteps: [
    'Apostille or legalize the ORIGINAL before the competent authority (in Argentina, depending on document type: MFA TAD or another applicable channel). Apostille is arranged by the client; it is not offered as a service.',
    'Sworn translation into English (or English → Spanish, depending on the filing).',
    'CTPCBA legalization of the translator’s signature and seal, if the recipient requires it.',
  ],
  orderLocalTitle: 'Foreign court document for use in Argentina',
  orderLocalBody:
    'In general: 1) apostille or consular legalization of the ORIGINAL in the issuing country (per treaties); 2) sworn translation into Spanish by an Argentine licensed sworn translator; 3) CTPCBA legalization when the local court, notary or body requires it. Translations produced abroad often need local ratification: confirm with the recipient.',
  ctpcbaNote:
    'CTPCBA legalization certifies the translator’s signature and seal, not the content or legal effects of the judgment. It may be digital (with online verification) or on paper.',
  quoteTitle: 'How to quote a judgment or case file',
  quoteBody:
    'Send readable scans or PDFs of every page to be translated (and any apostilles/legalizations). Indicate destination country and authority, whether you need CTPCBA legalization, and any urgency. Quotes are free; fees follow CTPCBA suggested minimum tariffs. Long case files increase page count.',
  disclaimer:
    'No legal advice is provided and acceptance by courts or authorities is not guaranteed. Always confirm the recipient’s requirements.',
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Do you translate the full case file or only the judgment?',
      a: 'It depends on what the recipient asks for. Some filings need only the decision; others need orders, letters rogatory or additional pages. Send what was requested for an accurate quote.',
    },
    {
      q: 'Is an apostille needed in addition to the translation?',
      a: 'Often yes, on the ORIGINAL, when the document travels abroad or arrives from abroad. Apostilles are issued by the competent authority and arranged by the client.',
    },
    {
      q: 'Does CTPCBA legalization validate the judgment?',
      a: 'No. It only authenticates the sworn translator’s signature and seal on the translation.',
    },
    {
      q: 'Which option should I choose in the quote form?',
      a: 'Select “Court Documents”. If the package also includes civil-registry certificates or other papers, mention that in the message.',
    },
  ],
  cta: 'Request a free quote',
  ctaHint: 'In the form, select “Court Documents”.',
  crossTitle: 'You may also like',
  crossA: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Sworn translation of powers of attorney and bylaws',
  crossBLink: '/traduccion-poderes-estatutos-societarios',
  crossC: 'Sworn translation of contracts',
  crossCLink: '/traduccion-contratos',
  crossD: 'How much does a sworn translation cost?',
  crossDLink: '/cuanto-cuesta-traduccion-publica',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function SentenciasDocumentosJudicialesContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;
  const url =
    'https://www.ml-traducciones.com/traduccion-sentencias-documentos-judiciales';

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

      <h2 className="heading-3 mt-10">{t.docsTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.docsList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-gray-700 mt-2 text-sm italic">{t.scopeNote}</p>

      <h2 className="heading-3 mt-10">{t.whenTitle}</h2>
      <ul className="list-disc pl-6 text-gray-700">
        {t.whenList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="heading-3 mt-10">{t.orderAbroadTitle}</h2>
      <ol className="list-decimal pl-6 text-gray-700">
        {t.orderAbroadSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      <h2 className="heading-3 mt-10">{t.orderLocalTitle}</h2>
      <p className="text-gray-700">{t.orderLocalBody}</p>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-6">
        <p className="text-gray-800 text-sm">{t.ctpcbaNote}</p>
      </div>

      <h2 className="heading-3 mt-10">{t.quoteTitle}</h2>
      <p className="text-gray-700">{t.quoteBody}</p>
      <p className="text-gray-700 mt-4 text-sm italic">{t.disclaimer}</p>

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
