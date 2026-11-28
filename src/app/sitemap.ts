import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.ml-traducciones.com';
  const lastmod = new Date().toISOString().split('T')[0];
  return [
    { url: `${base}/`, lastModified: lastmod, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/blog/`, lastModified: lastmod, changeFrequency: 'weekly', priority: 0.7 },
    {
      url: `${base}/apostilla-traduccion-publica-legalizacion-orden/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-documentos-extranjeros-argentina/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-publica-vs-certificada/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-partida-nacimiento-matrimonio/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-titulo-universitario-analitico/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-publica-legalizacion-ctpcba/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-antecedentes-penales/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-poderes-estatutos-societarios/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-contratos/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-permiso-viaje-menores/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-certificado-solteria-estado-civil/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-titulo-secundario-analitico/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-pasaporte-dni-identidad/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-testamento/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-escrituras-actas-notariales/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-licencia-conducir-extranjera/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-documentos-laborales-bancarios/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/cuanto-cuesta-traduccion-publica/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-convalidacion-titulo-extranjero/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-balances-estados-contables/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-informes-medicos-historia-clinica/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/traduccion-titulo-analitico-estudiar-exterior/`,
      lastModified: lastmod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}

