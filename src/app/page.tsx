'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Fees from '@/components/Fees';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useMemo } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Home() {
  const { language } = useLanguage();
  const jsonLdProfessional = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'María E. Lo Bianco — Traductora Pública (EN↔ES)',
      url: 'https://www.ml-traducciones.com/',
      image: 'https://www.ml-traducciones.com/melobianco-traductora.png',
      areaServed: 'Buenos Aires, Argentina',
      services: 'Traducción pública Inglés–Español (EN↔ES)',
      memberOf: 'CTPCBA',
      inLanguage: language,
    };
  }, [language]);

  const jsonLdPerson = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'María E. Lo Bianco',
      jobTitle: 'Traductora Pública',
      knowsLanguage: ['es', 'en'],
      alumniOf: 'Universidad de Buenos Aires',
      memberOf: 'CTPCBA',
      url: 'https://www.ml-traducciones.com/',
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProfessional) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <Hero />
        <About />
        <Services />
        <Fees />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
