/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';

export default function BlogIndexContent() {
  const { language } = useLanguage();
  const posts = [
    {
      href: '/apostilla-traduccion-publica-legalizacion-orden',
      title:
        language === 'en'
          ? 'Apostille, sworn translation and CTPCBA legalization: correct order'
          : 'Apostilla, traducción pública y legalización CTPCBA: orden correcto',
      desc:
        language === 'en'
          ? 'Official order per Notaries Association and MFA (TAD). E‑apostille of CTPCBA‑legalized translations.'
          : 'Orden según Escribanos CABA y Cancillería (TAD). E‑apostilla de traducciones legalizadas por el CTPCBA.',
    },
    {
      href: '/traduccion-documentos-extranjeros-argentina',
      title:
        language === 'en'
          ? 'Foreign documents → Spanish in Argentina: apostille, sworn EN→ES, CTPCBA'
          : 'Documentos extranjeros → español en Argentina: apostilla, traducción EN→ES, CTPCBA',
      desc:
        language === 'en'
          ? 'Order for births/marriages, universities, courts and filings in Argentina.'
          : 'Orden para partidas, universidades, juzgados y trámites en la Argentina.',
    },
    {
      href: '/traduccion-publica-vs-certificada',
      title:
        language === 'en'
          ? 'Argentine sworn vs certified translations: USCIS, consulates, universities'
          : 'Traducción pública argentina vs “certificada”: USCIS, consulados, universidades',
      desc:
        language === 'en'
          ? 'What USCIS requires under 8 CFR 103.2(b)(3). When CTPCBA legalization is needed.'
          : 'Qué pide USCIS (8 CFR 103.2(b)(3)). Cuándo hace falta legalización del CTPCBA.',
    },
    {
      href: '/traduccion-titulo-analitico-estudiar-exterior',
      title:
        language === 'en'
          ? 'Degree + transcript to study abroad: apostille → sworn EN↔ES → CTPCBA'
          : 'Título + analítico para estudiar afuera: apostilla → traducción EN↔ES → CTPCBA',
      desc:
        language === 'en'
          ? 'Full chain and official cut‑off dates for prior legalizations.'
          : 'Cadena completa y fechas de corte oficiales para legalizaciones previas.',
    },
    {
      href: '/traduccion-partida-nacimiento-matrimonio',
      title:
        language === 'en'
          ? 'Sworn translation of birth and marriage certificates (EN↔ES) in Buenos Aires'
          : 'Traducción pública de partidas de nacimiento y matrimonio (EN↔ES) en CABA',
      desc:
        language === 'en'
          ? 'When you need a sworn translation, CTPCBA legalization, and how to request a quote.'
          : 'Cuándo se requiere traducción pública, legalización CTPCBA y cómo cotizar.',
    },
    {
      href: '/traduccion-titulo-universitario-analitico',
      title:
        language === 'en'
          ? 'Sworn translation of university degrees and transcripts (EN↔ES)'
          : 'Traducción pública de título universitario y certificado analítico (EN↔ES)',
      desc:
        language === 'en'
          ? 'Degrees, diplomas, transcripts and syllabi. Apostille and CTPCBA legalization.'
          : 'Títulos, diplomas, analíticos y programas. Apostilla y legalización CTPCBA.',
    },
    {
      href: '/traduccion-publica-legalizacion-ctpcba',
      title:
        language === 'en'
          ? 'Sworn translation, CTPCBA legalization and apostille: order of steps'
          : 'Traducción pública, legalización CTPCBA y apostilla: el orden del trámite',
      desc:
        language === 'en'
          ? 'What CTPCBA certifies, digital vs paper legalization, apostille via TAD.'
          : 'Qué certifica el CTPCBA, legalización digital vs ológrafa y apostilla por TAD.',
    },
    {
      href: '/traduccion-antecedentes-penales',
      title:
        language === 'en'
          ? 'Sworn translation of criminal record certificates (RNR) — EN↔ES'
          : 'Traducción pública de antecedentes penales (RNR) — EN↔ES',
      desc:
        language === 'en'
          ? 'Visas, residency, citizenship and work. Order: apostille, sworn translation, optional CTPCBA legalization.'
          : 'Visas, residencia, ciudadanía y trabajo. Orden: apostilla, traducción pública y legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-poderes-estatutos-societarios',
      title:
        language === 'en'
          ? 'Sworn translation of powers of attorney and bylaws — EN↔ES'
          : 'Traducción pública de poderes y estatutos societarios — EN↔ES',
      desc:
        language === 'en'
          ? 'General/special PoAs, bylaws, incorporation and minutes for corporate/legal use.'
          : 'Poderes generales/especiales, estatutos, constitutivas y actas para uso societario/legal.',
    },
    {
      href: '/traduccion-contratos',
      title:
        language === 'en'
          ? 'Sworn translation of contracts — EN↔ES'
          : 'Traducción pública de contratos — EN↔ES',
      desc:
        language === 'en'
          ? 'Lease, services, distribution, sale and purchase. Commercial/legal intent.'
          : 'Alquiler, servicios, distribución, compraventa. Enfoque jurídico/comercial.',
    },
    {
      href: '/traduccion-permiso-viaje-menores',
      title:
        language === 'en'
          ? 'Sworn translation of parental travel authorizations for minors — EN↔ES'
          : 'Traducción pública de autorización/permiso de viaje de menores — EN↔ES',
      desc:
        language === 'en'
          ? 'Parental authorizations and travel consent forms. Apostille by competent authority; sworn EN↔ES; optional CTPCBA legalization.'
          : 'Autorizaciones parentales y formularios de viaje. Apostilla por autoridad competente; traducción EN↔ES; legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-certificado-solteria-estado-civil',
      title:
        language === 'en'
          ? 'Sworn translation of single-status/civil status certificates — EN↔ES'
          : 'Traducción pública de certificado de soltería / estado civil — EN↔ES',
      desc:
        language === 'en'
          ? 'For marriage abroad, embassies and civil filings. Apostille of originals; sworn EN↔ES; optional CTPCBA.'
          : 'Para matrimonio en el exterior, embajadas y presentaciones civiles. Apostilla del ORIGINAL; traducción EN↔ES; legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-titulo-secundario-analitico',
      title:
        language === 'en'
          ? 'Sworn translation of secondary diplomas/certificates/transcripts — EN↔ES'
          : 'Traducción pública de título/certificado/analítico de estudios secundarios — EN↔ES',
      desc:
        language === 'en'
          ? 'High‑school diplomas and transcripts. Apostille of originals; sworn EN↔ES; optional CTPCBA.'
          : 'Bachiller: títulos y analíticos. Apostilla del ORIGINAL; traducción EN↔ES; legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-pasaporte-dni-identidad',
      title:
        language === 'en'
          ? 'Sworn translation of passports and IDs — EN↔ES'
          : 'Traducción pública de pasaporte, DNI y documentos de identidad — EN↔ES',
      desc:
        language === 'en'
          ? 'Visas, banking, foreign authorities. Notarized copies often precede apostille; sworn EN↔ES; optional CTPCBA legalization.'
          : 'Visas, bancos, autoridades del exterior. Copias suelen certificarse ante escribano antes de apostillar; traducción EN↔ES; legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-testamento',
      title:
        language === 'en'
          ? 'Sworn translation of wills for probate — EN↔ES'
          : 'Traducción pública de testamentos para sucesión — EN↔ES',
      desc:
        language === 'en'
          ? 'For probate/courts and notaries. Apostille of originals by competent authority; sworn EN↔ES; optional CTPCBA.'
          : 'Para sucesiones/juzgados y escribanos. Apostilla del ORIGINAL por autoridad competente; traducción EN↔ES; legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-escrituras-actas-notariales',
      title:
        language === 'en'
          ? 'Sworn translation of notarial deeds and acts — EN↔ES'
          : 'Traducción pública de escrituras y actas notariales — EN↔ES',
      desc:
        language === 'en'
          ? 'Deeds (sale/mortgage) and notarial acts. Apostille by competent authority; sworn EN↔ES; optional CTPCBA legalization.'
          : 'Escrituras (compraventa/hipoteca) y actas. Apostilla por autoridad competente; traducción EN↔ES; legalización CTPCBA opcional.',
    },
    {
      href: '/traduccion-licencia-conducir-extranjera',
      title:
        language === 'en'
          ? 'Sworn translation of foreign driver’s licenses and legal status certificates — EN↔ES'
          : 'Traducción pública de licencia de conducir extranjera y certificado de legalidad — EN↔ES',
      desc:
        language === 'en'
          ? 'Exchange/renewal in Buenos Aires and use abroad. Foreign documents: apostille/consular validation and sworn EN↔ES translation.'
          : 'Canje/renovación en CABA y uso en el exterior. Documentación extranjera: apostilla/validación consular y traducción pública EN↔ES.',
    },
    {
      href: '/traduccion-documentos-laborales-bancarios',
      title:
        language === 'en'
          ? 'Sworn translation of employment and banking documents — EN↔ES'
          : 'Traducción pública de documentos laborales y bancarios — EN↔ES',
      desc:
        language === 'en'
          ? 'Employment letters, pay slips, proof of income/registration, bank statements and references. Confirm recipient requirements.'
          : 'Certificados de trabajo, recibos de sueldo, constancias, extractos y referencias. Verificá requisitos con el organismo.',
    },
    {
      href: '/cuanto-cuesta-traduccion-publica',
      title:
        language === 'en'
          ? 'How much does a sworn translation cost in Buenos Aires?'
          : '¿Cuánto cuesta una traducción pública en Buenos Aires?',
      desc:
        language === 'en'
          ? 'Pricing factors and how to get a fast quote. No specific fees or timelines published.'
          : 'Factores de precio y cómo cotizar rápido. Sin publicar importes ni plazos.',
    },
    {
      href: '/traduccion-convalidacion-titulo-extranjero',
      title:
        language === 'en'
          ? 'Sworn translation to Spanish for foreign degree recognition'
          : 'Convalidación/revalidación: traducción al español de título extranjero',
      desc:
        language === 'en'
          ? 'Degrees, transcripts and syllabi issued in English → Spanish sworn translation for use in Argentina.'
          : 'Títulos, analíticos y programas emitidos en inglés → traducción pública al español para uso en Argentina.',
    },
    {
      href: '/traduccion-balances-estados-contables',
      title:
        language === 'en'
          ? 'Sworn translation of financial statements and audit reports — EN↔ES'
          : 'Traducción pública de balances y estados contables — EN↔ES',
      desc:
        language === 'en'
          ? 'For banks, IGJ, HQs, investors and tenders. CTPCBA legalization upon request.'
          : 'Para bancos, IGJ, casas matrices, inversores y licitaciones. CTPCBA a pedido.',
    },
    {
      href: '/traduccion-informes-medicos-historia-clinica',
      title:
        language === 'en'
          ? 'Sworn translation of medical records and reports — EN↔ES'
          : 'Traducción pública de informes médicos e historia clínica — EN↔ES',
      desc:
        language === 'en'
          ? 'For treatment abroad, insurance/reimbursements, visas, studies and procedures.'
          : 'Para tratamientos en el exterior, seguros/reintegros, visas, estudios y trámites.',
    },
  ];

  return (
    <section className="container-width px-4 sm:px-6 lg:px-8">
      <h1 className="heading-1 mb-6">{language === 'en' ? 'Blog' : 'Blog'}</h1>
      <p className="text-gray-700 mb-10 max-w-3xl">
        {language === 'en'
          ? 'Practical guides about sworn translations (EN↔ES), CTPCBA legalization and apostilles.'
          : 'Guías prácticas sobre traducción pública (EN↔ES), legalización del CTPCBA y apostillas.'}
      </p>

      <div className="grid md:grid-cols-2 gap-6 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            href={post.href}
            key={post.href}
            className="block rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow bg-white"
          >
            <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
            <p className="text-sm text-gray-600">{post.desc}</p>
            <span className="inline-flex items-center mt-3 text-sunflower-700 font-medium">
              {language === 'en' ? 'Read more' : 'Leer más'}
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

