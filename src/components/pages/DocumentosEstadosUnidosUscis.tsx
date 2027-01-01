/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';
import { useMemo } from 'react';

const ES = {
  h1: 'Traducción pública al inglés para trámites en EE.UU. (USCIS / visas / green card)',
  intro:
    'Guía práctica para presentar documentación argentina en inglés ante USCIS y otros organismos de Estados Unidos (visas, residencia / green card, ciudadanía y gestiones relacionadas). La traducción pública se realiza con firma y sello de traductora pública matriculada (CTPCBA), par inglés ↔ español.',
  docsTitle: 'Documentos argentinos que suelen pedirse en inglés',
  docsList: [
    'Partidas de nacimiento o matrimonio (y, según el trámite, otras actas del registro civil).',
    'Certificado de antecedentes penales (RNR).',
    'Títulos, diplomas y certificados analíticos (transcripts).',
    'Sentencias y documentación judicial cuando el caso lo requiere.',
  ],
  docsLinksIntro: 'Guías relacionadas:',
  uscisTitle: 'Qué suele implicar una “certified translation” para USCIS',
  uscisBody:
    'Según la normativa y el manual de políticas de USCIS, un documento en idioma extranjero que se presente como prueba suele ir acompañado de una traducción completa al inglés. El traductor certifica que la traducción es completa y exacta, y que es competente para traducir del idioma extranjero al inglés. Los lineamientos pueden actualizarse: confirmá siempre el requisito vigente con USCIS o con tu abogado/asesor del trámite.',
  vsTitle: 'Certified translation de USCIS vs. traducción pública argentina (CTPCBA)',
  vsBody:
    'En Argentina, la figura legal es la traducción pública: la realiza una traductora pública matriculada y se certifica con firma y sello. A pedido, el CTPCBA puede legalizar esa firma y ese sello (no el contenido del documento). Eso no es lo mismo que una apostilla ni que una certificación emitida por un organismo estadounidense. Para USCIS, lo que suele pedirse es la certificación del traductor sobre la fidelidad de la traducción; la legalización CTPCBA es un paso argentino separado, útil cuando el organismo receptor la solicita.',
  orderTitle: 'Orden sugerido cuando el documento argentino va a EE.UU.',
  orderSteps: [
    'Apostilla del ORIGINAL ante la autoridad competente del país emisor (en Argentina, normalmente Cancillería mediante TAD o, según el tipo de documento, el canal que corresponda). La apostilla la gestiona el cliente; no se ofrece como servicio de esta traductora.',
    'Traducción pública al inglés (firma y sello).',
    'Opcional: legalización CTPCBA de la firma y del sello de la traductora, si el destinatario la pide.',
  ],
  apostilleNote:
    'La apostilla certifica la autenticidad de la firma/sello del documento público original (o de una legalización posterior, cuando corresponde). No sustituye la traducción ni la legalización del CTPCBA.',
  quoteTitle: 'Cómo cotizar',
  quoteBody:
    'Enviá escaneos nítidos o PDFs del documento completo y de toda apostilla o legalización previa. Indicá el trámite (por ejemplo visa, green card, ciudadanía) y si necesitás legalización CTPCBA. La cotización es sin cargo y los honorarios siguen los aranceles mínimos sugeridos por el CTPCBA.',
  disclaimer:
    'Esta página es informativa. No se garantiza la aceptación por USCIS ni por ninguna autoridad. Verificá siempre los requisitos de tu formulario, checklist o abogado antes de encargar traducciones.',
  sourcesTitle: 'Fuentes oficiales (consultar vigentes)',
  src1: 'USCIS Policy Manual — Evidence (traducciones)',
  src1Link: 'https://www.uscis.gov/policy-manual/volume-1-part-e-chapter-6',
  src2: 'Cancillería — Apostilla / TAD',
  src2Link: 'https://www.argentina.gob.ar/cancilleria/servicios/apostilla',
  src3: 'CTPCBA / Traductores.org.ar',
  src3Link: 'https://www.traductores.org.ar/',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿USCIS exige una traductora pública argentina matriculada?',
      a: 'USCIS suele exigir una traducción completa al inglés con certificación del traductor sobre exactitud y competencia. No equivale automáticamente a la matrícula argentina ni a la legalización del CTPCBA. Confirmá el requisito de tu caso con USCIS o tu asesor.',
    },
    {
      q: '¿Necesito apostilla además de la traducción?',
      a: 'Muchas presentaciones piden el original apostillado (o con la legalización que corresponda) más la traducción. La apostilla la emite la autoridad competente y la gestiona el cliente; no se comercializa aquí.',
    },
    {
      q: '¿La legalización del CTPCBA reemplaza la certified translation?',
      a: 'No. El CTPCBA legaliza la firma y el sello de la traductora pública, no el contenido. Es un trámite argentino distinto de la certificación que USCIS describe para traducciones.',
    },
    {
      q: '¿Publican precios o plazos?',
      a: 'No se publican importes ni plazos. Cotización gratuita por el formulario; honorarios según aranceles mínimos sugeridos del CTPCBA.',
    },
  ],
  cta: 'Solicitar cotización gratuita',
  ctaHint: 'En el formulario, seleccioná “Documentos Personales”, “Académicos” o “Judiciales”, según el caso.',
  crossTitle: 'También puede interesarte',
  crossA: 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Traducción pública de antecedentes penales (RNR)',
  crossBLink: '/traduccion-antecedentes-penales',
  crossC: 'Traducción pública de partidas de nacimiento y matrimonio',
  crossCLink: '/traduccion-partida-nacimiento-matrimonio',
  crossD: '¿Cuánto cuesta una traducción pública?',
  crossDLink: '/cuanto-cuesta-traduccion-publica',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

const EN = {
  h1: 'Sworn English translation for U.S. filings (USCIS / visas / green card)',
  intro:
    'Practical guide for submitting Argentine documents in English to USCIS and other U.S. authorities (visas, residence / green card, citizenship and related filings). Translations are prepared by a licensed sworn translator (CTPCBA), English ↔ Spanish only.',
  docsTitle: 'Argentine documents commonly requested in English',
  docsList: [
    'Birth or marriage certificates (and other civil-registry records, depending on the filing).',
    'Criminal record certificate (RNR).',
    'Degrees, diplomas and academic transcripts.',
    'Judgments and court papers when the case requires them.',
  ],
  docsLinksIntro: 'Related guides:',
  uscisTitle: 'What a USCIS “certified translation” usually means',
  uscisBody:
    'Under USCIS regulations and the Policy Manual, a foreign-language document submitted as evidence is generally accompanied by a full English translation. The translator certifies that the translation is complete and accurate and that they are competent to translate from the foreign language into English. Requirements can change: always confirm the current rule with USCIS or your attorney/advisor.',
  vsTitle: 'USCIS certified translation vs. Argentine sworn translation (CTPCBA)',
  vsBody:
    'In Argentina, the legal figure is the “traducción pública”: a licensed sworn translator certifies accuracy with signature and seal. Upon request, the CTPCBA can legalize that signature and seal (not the document’s content). That is not an apostille and not a U.S. agency certification. For USCIS, what is usually described is the translator’s certification of accuracy; CTPCBA legalization is a separate Argentine step when the recipient asks for it.',
  orderTitle: 'Suggested order when an Argentine document goes to the U.S.',
  orderSteps: [
    'Apostille the ORIGINAL before the competent authority in the issuing country (in Argentina, typically the Ministry of Foreign Affairs via TAD, or the applicable channel for the document type). Apostille is handled by the client; it is not offered as a service here.',
    'Sworn translation into English (signature and seal).',
    'Optional: CTPCBA legalization of the translator’s signature and seal, if the recipient requires it.',
  ],
  apostilleNote:
    'An apostille authenticates the signature/seal on the original public document (or on a later legalization, when applicable). It does not replace the translation or CTPCBA legalization.',
  quoteTitle: 'How to get a quote',
  quoteBody:
    'Send clear scans or PDFs of the full document and any prior apostille or legalization. Indicate the filing (e.g. visa, green card, citizenship) and whether you need CTPCBA legalization. Quotes are free and fees follow CTPCBA minimum tariffs.',
  disclaimer:
    'This page is informational. Acceptance by USCIS or any authority is not guaranteed. Always verify the requirements of your form, checklist or attorney before ordering translations.',
  sourcesTitle: 'Official sources (check current versions)',
  src1: 'USCIS Policy Manual — Evidence (translations)',
  src1Link: 'https://www.uscis.gov/policy-manual/volume-1-part-e-chapter-6',
  src2: 'Argentine MFA — Apostille / TAD',
  src2Link: 'https://www.argentina.gob.ar/cancilleria/servicios/apostilla',
  src3: 'CTPCBA / Traductores.org.ar',
  src3Link: 'https://www.traductores.org.ar/',
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Does USCIS require an Argentine sworn translator?',
      a: 'USCIS generally requires a full English translation with the translator’s certification of accuracy and competence. That is not automatically the same as Argentine licensing or CTPCBA legalization. Confirm your case with USCIS or your advisor.',
    },
    {
      q: 'Do I need an apostille in addition to the translation?',
      a: 'Many filings ask for an apostilled original (or the applicable legalization) plus the translation. Apostilles are issued by the competent authority and arranged by the client; they are not sold here.',
    },
    {
      q: 'Does CTPCBA legalization replace a certified translation?',
      a: 'No. CTPCBA legalizes the translator’s signature and seal, not the content. It is a separate Argentine step from the certification USCIS describes for translations.',
    },
    {
      q: 'Do you publish prices or turnaround times?',
      a: 'No amounts or timelines are published. Free quotes via the form; fees follow CTPCBA suggested minimum tariffs.',
    },
  ],
  cta: 'Request a free quote',
  ctaHint: 'In the form, select “Personal”, “Academic” or “Court Documents”, as applicable.',
  crossTitle: 'You may also like',
  crossA: 'Sworn translation, CTPCBA legalization and apostille: order of steps',
  crossALink: '/traduccion-publica-legalizacion-ctpcba',
  crossB: 'Sworn translation of criminal record certificates (RNR)',
  crossBLink: '/traduccion-antecedentes-penales',
  crossC: 'Sworn translation of birth and marriage certificates',
  crossCLink: '/traduccion-partida-nacimiento-matrimonio',
  crossD: 'How much does a sworn translation cost?',
  crossDLink: '/cuanto-cuesta-traduccion-publica',
  breadcrumbBlog: 'Blog',
  metaAuthor: 'María E. Lo Bianco',
};

export default function DocumentosEstadosUnidosUscisContent() {
  const { language } = useLanguage();
  const t = language === 'en' ? EN : ES;
  const url =
    'https://www.ml-traducciones.com/traduccion-documentos-estados-unidos-uscis';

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
      <p className="text-gray-700 mt-2">
        {t.docsLinksIntro}{' '}
        <Link
          href="/traduccion-partida-nacimiento-matrimonio"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'birth/marriage certificates' : 'partidas'}
        </Link>
        {' · '}
        <Link
          href="/traduccion-antecedentes-penales"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'criminal records' : 'antecedentes penales'}
        </Link>
        {' · '}
        <Link
          href="/traduccion-titulo-universitario-analitico"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'degrees/transcripts' : 'títulos / analíticos'}
        </Link>
        {' · '}
        <Link
          href="/traduccion-sentencias-documentos-judiciales"
          className="text-sunflower-700 underline"
        >
          {language === 'en' ? 'court documents' : 'documentos judiciales'}
        </Link>
      </p>

      <h2 className="heading-3 mt-10">{t.uscisTitle}</h2>
      <p className="text-gray-700">{t.uscisBody}</p>

      <h2 className="heading-3 mt-10">{t.vsTitle}</h2>
      <p className="text-gray-700">{t.vsBody}</p>

      <h2 className="heading-3 mt-10">{t.orderTitle}</h2>
      <ol className="list-decimal pl-6 text-gray-700">
        {t.orderSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-6">
        <p className="text-gray-800 text-sm">{t.apostilleNote}</p>
      </div>

      <h2 className="heading-3 mt-10">{t.quoteTitle}</h2>
      <p className="text-gray-700">{t.quoteBody}</p>
      <p className="text-gray-700 mt-4 text-sm italic">{t.disclaimer}</p>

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
