/**
 * Inyecta el HTML prerenderizado en dist/index.html y genera las páginas extra
 * (por ejemplo dist/asesor-licitaciones/index.html) con su propia cabecera.
 *
 * Se ejecuta después de los dos builds de Vite (cliente y servidor). El cliente
 * sigue montando la aplicación con createRoot: el marcado inyectado es para los
 * rastreadores y para que se vea contenido antes de que arranque el JavaScript.
 */
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE = 'https://licicont.me';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(resolve(root, 'dist/index.html'), 'utf-8');

const { render, EXTRA_PAGES, SITEMAP } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error('No se encontró el contenedor #root en dist/index.html');
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const textLength = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;

/**
 * Reemplaza una etiqueta de la cabecera y falla si no existe, para no publicar una página con la cabecera de otra.
 * Todos los reemplazos usan una función: así los precios ("$1.500.000") no se leen como patrones "$1".
 */
function swap(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`No se encontró ${label} en la plantilla`);
  return html.replace(pattern, () => replacement);
}

// Portada
const home = render('/');
writeFileSync(resolve(root, 'dist/index.html'), template.replace(marker, () => `<div id="root">${home}</div>`), 'utf-8');
console.log(`[prerender] / → ${textLength(home)} caracteres de texto`);

// Páginas extra: misma plantilla, con título, descripción, canónica y datos estructurados propios
for (const page of EXTRA_PAGES) {
  const url = `${SITE}${page.path}`;
  const title = escapeAttr(page.title);
  const description = escapeAttr(page.description);
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'el título');
  html = swap(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`, 'la descripción');
  html = swap(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'la canónica');
  html = swap(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  html = swap(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`, 'og:title');
  html = swap(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`, 'og:description');
  html = swap(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`, 'twitter:title');
  html = swap(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`, 'twitter:description');

  // Datos estructurados: se conservan negocio, persona y sitio; las preguntas de la portada se
  // reemplazan por las de esta página y se añaden la página y su ruta de navegación.
  const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const match = html.match(ld);
  if (!match) throw new Error('No se encontraron los datos estructurados en la plantilla');
  const data = JSON.parse(match[1]);
  // El video solo se declara en las páginas que lo muestran.
  data['@graph'] = data['@graph'].filter((n) => n['@type'] !== 'FAQPage' && (page.video || n['@type'] !== 'VideoObject'));
  data['@graph'].push(
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'es-CO',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#business` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [{ name: 'Inicio', path: '/' }, ...page.crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${SITE}${c.path}`,
      })),
    }
  );
  if (page.faq.length) {
    data['@graph'].push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  if (page.article) {
    data['@graph'].push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: page.article.headline,
      datePublished: page.article.datePublished,
      dateModified: page.article.dateModified,
      inLanguage: 'es-CO',
      mainEntityOfPage: { '@id': `${url}#webpage` },
      author: { '@id': `${SITE}/#founder` },
      publisher: { '@id': `${SITE}/#business` },
      image: `${SITE}/logo.jpeg`,
    });
  }
  html = html.replace(ld, () => `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n    </script>`);

  const body = render(page.path);
  const dir = resolve(root, `dist${page.path}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), html.replace(marker, () => `<div id="root">${body}</div>`), 'utf-8');
  console.log(`[prerender] ${page.path} → ${textLength(body)} caracteres de texto`);
}

// Sitemap generado en cada compilación: las páginas y guías nuevas entran solas.
const urls = SITEMAP.map((u) => `  <url>\n    <loc>${SITE}${u.path}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n');
writeFileSync(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf-8');
console.log(`[prerender] sitemap.xml → ${SITEMAP.length} direcciones`);

// El build de servidor es un artefacto intermedio.
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
