// Cloudflare Worker: site-proxy-new
// FINAL VERSION - Directe doorgave (geen iframe) + API proxy
const PREVIEW_URL = 'https://fworks-consolidate-1.emergent.host';

// Domeinen die alleen een "In Constructie" pagina tonen (klant nog niet akkoord)
const IN_CONSTRUCTION = {};

const SITE_MAPPING = {
  'labottegaherent.com': '/site/bottega',
  'www.labottegaherent.com': '/site/bottega',
  'lacantinaitaliana.net': '/site/cantina',
  'www.lacantinaitaliana.net': '/site/cantina',
  'ascolizaventem.com': '/site/ascoli',
  'www.ascolizaventem.com': '/site/ascoli',
  'ristorantemercato.be': '/site/mercato',
  'www.ristorantemercato.be': '/site/mercato',
  'tracemaster-rastreadores.com': '/site/tracemaster',
  'www.tracemaster-rastreadores.com': '/site/tracemaster',
  'theobeans-export.com': '/site/theobeans',
  'www.theobeans-export.com': '/site/theobeans',
  'fworksbuilders.com': '/site/fworks',
  'www.fworksbuilders.com': '/site/fworks',
  'smeraldavacanze.it': '/site/smeralda',
  'www.smeraldavacanze.it': '/site/smeralda',
  'albertopantoja.com': '/site/albertopantoja',
  'www.albertopantoja.com': '/site/albertopantoja',
  'albertopantoja.ec': '/site/albertopantoja',
  'www.albertopantoja.ec': '/site/albertopantoja',
  'hoteldelpacifico.net': '/site/hoteldelpacifico',
  'www.hoteldelpacifico.net': '/site/hoteldelpacifico',
  'rccb.fworksbuilders.com': '/site/rccb',
  'rccbgroup.be': '/site/rccb',
  'www.rccbgroup.be': '/site/rccb',
  'rccbgroup.com': '/site/rccb',
  'www.rccbgroup.com': '/site/rccb',
  'ilsiciliano.fworksbuilders.com': '/site/ilsiciliano',
  'ilsiciliano-santodomingo.com': '/site/ilsiciliano',
  'www.ilsiciliano-santodomingo.com': '/site/ilsiciliano',
  'sanfrancisco.fworksbuilders.com': '/site/sanfrancisco',
  'sanfrancisco-haciendaturistica.com': '/site/sanfrancisco',
  'www.sanfrancisco-haciendaturistica.com': '/site/sanfrancisco',
  'chocoroute.fworksbuilders.com': '/site/chocoroute',
  'chocoroute.com': '/site/chocoroute',
  'www.chocoroute.com': '/site/chocoroute',
  'solaeti.fworksbuilders.com': '/site/solaeti',
  'solaetiproperties.com': '/site/solaeti',
  'www.solaetiproperties.com': '/site/solaeti'
};

const SITE_TITLES = {
  '/site/bottega': 'La Bottega Italiana Herent',
  '/site/cantina': 'La Cantina Italiana Tervuren',
  '/site/ascoli': "L'Ascoli Zaventem",
  '/site/mercato': 'Ristorante Mercato',
  '/site/tracemaster': 'Tracemaster GPS',
  '/site/theobeans': 'Theo Beans Export',
  '/site/fworks': 'fworksbuilders - Web Design',
  '/site/smeralda': 'Résidence Villa Smeralda - Sardinia',
  '/site/albertopantoja': 'Alberto Pantoja | Trayectoria y actualidad',
  '/site/hoteldelpacifico': 'Hotel del Pacífico - Santo Domingo, Ecuador',
  '/site/rccb': 'RCCB - Retail Cleaning Care Belgium',
  '/site/ilsiciliano': 'Il Siciliano — Trattoria Pizzería — Santo Domingo, Ecuador',
  '/site/sanfrancisco': 'Club San Francisco — Hacienda Turística',
  '/site/chocoroute': 'ChocoRoute — Export Consultant Ecuador · Europe',
  '/site/solaeti': 'Solaeti Properties — Immobilier Costa Blanca'
};

// Domeinen waar het klant-dashboard direct op het eigen domein draait (/admin en /mi-sitio)
const DIRECT_ADMIN = {
  'sanfrancisco-haciendaturistica.com': { title: 'Club San Francisco — Administración', icon: '/images/sanfrancisco/logo/sanfrancisco-logo.png' },
  'www.sanfrancisco-haciendaturistica.com': { title: 'Club San Francisco — Administración', icon: '/images/sanfrancisco/logo/sanfrancisco-logo.png' }
};

const SITE_DESCRIPTIONS = {
  '/site/albertopantoja': 'José Alberto Pantoja Guzmán. Exconcejal del cantón Santo Domingo y dirigente político de Santo Domingo de los Tsáchilas. Trayectoria, gestión y actualidad.',
  '/site/chocoroute': 'ChocoRoute: exportación de chocolate ecuatoriano a Europa. Cumplimiento UE, etiquetado, EUDR y presentación personal a compradores europeos.',
  '/site/solaeti': 'Solaeti Properties : votre agence immobilière sur la Costa Blanca. Achat, vente et investissement en Espagne, en français, espagnol, anglais, néerlandais, allemand et russe.'
};

// =====================================================
// IN CONSTRUCTION PAGES
// =====================================================

function renderSanFranciscoConstruction() {
  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Club San Francisco — Próximamente</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { min-height: 100vh; background: #0a0a0a; color: #f5efe0; font-family: 'Inter', sans-serif; overflow-x: hidden; }
    .video-bg { position: fixed; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
    .overlay { position: fixed; inset: 0; background: linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.75) 100%), radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.08) 0%, transparent 40%); z-index: 1; pointer-events: none; }
    .container { position: relative; z-index: 2; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem 2rem 9rem; text-align: center; }
    .sf-logo { width: clamp(180px, 22vw, 280px); height: auto; margin-bottom: 2rem; filter: drop-shadow(0 10px 40px rgba(0,0,0,0.7)); animation: fadeInLogo 1.2s ease-out; }
    @keyframes fadeInLogo { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
    .badge { display: inline-block; padding: 0.5rem 1.25rem; border: 1px solid rgba(212, 175, 55, 0.5); background: rgba(10,10,10,0.35); backdrop-filter: blur(8px); border-radius: 999px; color: #d4af37; font-size: 0.75rem; letter-spacing: 0.3em; text-transform: uppercase; margin-bottom: 2rem; }
    h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 5.5vw, 4rem); font-weight: 500; line-height: 1.05; color: #f5efe0; margin-bottom: 1rem; letter-spacing: -0.02em; text-shadow: 0 4px 30px rgba(0,0,0,0.6); }
    h1 .accent { display: block; color: #d4af37; font-style: italic; font-weight: 400; }
    .divider { width: 60px; height: 1px; background: #d4af37; margin: 1.75rem auto; }
    .tagline { font-size: 1.05rem; color: rgba(245, 239, 224, 0.92); max-width: 600px; line-height: 1.7; font-weight: 300; margin-bottom: 2.25rem; text-shadow: 0 2px 20px rgba(0,0,0,0.7); }
    .cta-whatsapp { display: inline-flex; align-items: center; gap: 0.7rem; padding: 0.95rem 1.8rem; background: #25d366; color: #ffffff; border-radius: 999px; font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 600; text-decoration: none; box-shadow: 0 10px 30px rgba(37, 211, 102, 0.35), 0 4px 12px rgba(0,0,0,0.5); transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease; margin-bottom: 2rem; }
    .cta-whatsapp:hover { transform: translateY(-2px) scale(1.02); background: #1ebe5d; }
    .cta-whatsapp svg { width: 22px; height: 22px; }
    .cta-sub { font-size: 0.78rem; color: rgba(245, 239, 224, 0.72); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 2.5rem; }
    .meta { display: flex; gap: 2rem; flex-wrap: wrap; justify-content: center; font-size: 0.85rem; color: rgba(245, 239, 224, 0.9); letter-spacing: 0.15em; text-transform: uppercase; text-shadow: 0 2px 10px rgba(0,0,0,0.7); }
    .meta span { display: flex; align-items: center; gap: 0.5rem; }
    .meta .dot { width: 4px; height: 4px; background: #d4af37; border-radius: 50%; }
    footer { position: fixed; bottom: 1.75rem; left: 0; right: 0; z-index: 10; display: flex; flex-direction: column; align-items: center; gap: 0.65rem; pointer-events: none; }
    footer .by { font-family: 'Inter', sans-serif; font-size: 0.85rem; color: #f5efe0; letter-spacing: 0.18em; text-transform: uppercase; text-shadow: 0 2px 14px rgba(0,0,0,0.9); }
    footer a { pointer-events: auto; display: inline-block; text-decoration: none; transition: transform 0.3s ease; }
    footer a:hover { transform: translateY(-2px); }
    footer img { height: 38px; width: auto; display: block; filter: drop-shadow(0 4px 18px rgba(0,0,0,0.7)) brightness(1.15); transition: filter 0.3s ease; }
    footer a:hover img { filter: drop-shadow(0 6px 22px rgba(212,175,55,0.5)) brightness(1.3); }
    @media (max-width: 640px) { .sf-logo { width: 160px; margin-bottom: 1.5rem; } .cta-whatsapp { font-size: 0.9rem; padding: 0.85rem 1.5rem; } footer .by { font-size: 0.72rem; letter-spacing: 0.14em; } footer img { height: 30px; } }
  </style>
</head>
<body>
  <video class="video-bg" autoplay muted loop playsinline><source src="/images/sanfrancisco/video/hero-compilation.mp4" type="video/mp4"></video>
  <div class="overlay"></div>
  <div class="container">
    <img class="sf-logo" src="/images/sanfrancisco/logo/sanfrancisco-logo.png" alt="Club San Francisco">
    <span class="badge">Próximamente · Coming Soon</span>
    <h1>Club San Francisco<span class="accent">Hacienda Turística</span></h1>
    <div class="divider"></div>
    <p class="tagline">Estamos preparando una experiencia única en el corazón de la naturaleza ecuatoriana. Nuestro sitio web estará disponible muy pronto.</p>
    <a class="cta-whatsapp" href="https://wa.me/593999060566?text=Hola%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20Club%20San%20Francisco" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.521.074-.794.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>
      <span>+593 99 906 0566 · WhatsApp</span>
    </a>
    <div class="cta-sub">¿Quieres más información? Contáctanos</div>
    <div class="meta"><span><span class="dot"></span> Hospedaje</span><span><span class="dot"></span> Caballos</span><span><span class="dot"></span> Actividades</span><span><span class="dot"></span> Restaurante</span></div>
  </div>
  <footer>
    <span class="by">© ${new Date().getFullYear()} · Diseñado por</span>
    <a href="https://fworksbuilders.com" target="_blank" rel="noopener"><img src="/images/fworks-logo.png" alt="fworksbuilders"></a>
  </footer>
</body>
</html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'no-cache, no-store, must-revalidate', 'X-Robots-Tag': 'noindex, nofollow' } });
}

function renderInConstruction(siteKey) {
  return renderSanFranciscoConstruction();
}

// =====================================================
// MAIN HANDLER
// =====================================================

// IMAGES: proxy /images/ to /api/images/ with Cloudflare edge cache (Range requests bypass cache)
async function serveImage(request, ctx, pathname) {
  const apiUrl = PREVIEW_URL + '/api' + pathname;
  const range = request.headers.get('Range');
  const cache = caches.default;
  const cacheKey = new Request(new URL(request.url).origin + pathname, { method: 'GET' });

  if (!range && request.method === 'GET') {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }

  try {
    const upstream = await fetch(apiUrl, { headers: range ? { 'Range': range } : {} });
    const headers = new Headers();
    headers.set('Content-Type', upstream.headers.get('Content-Type') || 'image/jpeg');
    headers.set('Cache-Control', upstream.ok ? 'public, max-age=31536000, immutable' : 'no-cache, no-store, must-revalidate');
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Accept-Ranges', 'bytes');
    if (upstream.headers.get('Content-Range')) headers.set('Content-Range', upstream.headers.get('Content-Range'));
    if (upstream.headers.get('Content-Length')) headers.set('Content-Length', upstream.headers.get('Content-Length'));
    const response = new Response(upstream.body, { status: upstream.status, headers });
    if (!range && upstream.status === 200 && request.method === 'GET') {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }
    return response;
  } catch (e) {
    return new Response('Image not found', { status: 404, headers: { 'Cache-Control': 'no-cache' } });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    const pathname = url.pathname;

    // 301 redirect for RCCB Group: legacy .be -> primary .com domain (SEO)
    if (hostname === 'rccbgroup.be' || hostname === 'www.rccbgroup.be') {
      return Response.redirect('https://rccbgroup.com' + pathname + url.search, 301);
    }

    // 301 redirect Solaeti: oud subdomein en adres zonder www -> www.solaetiproperties.com
    if (hostname === 'solaeti.fworksbuilders.com' || hostname === 'solaetiproperties.com') {
      return Response.redirect('https://www.solaetiproperties.com' + pathname + url.search, 301);
    }

    // Voor "In Constructie" domeinen: serveer images/video via proxy, HTML = construction page
    if (hostname in IN_CONSTRUCTION) {
      if (pathname.startsWith('/images/')) {
        return serveImage(request, ctx, pathname);
      }
      return renderInConstruction(IN_CONSTRUCTION[hostname]);
    }

    const sitePath = SITE_MAPPING[hostname];
    if (!sitePath) {
      return new Response('Site not found', { status: 404 });
    }

    // API CALLS: Proxy directly to backend
    if (pathname.startsWith('/api/')) {
      const apiUrl = PREVIEW_URL + pathname + url.search;
      try {
        const response = await fetch(apiUrl, {
          method: request.method,
          headers: {
            'Content-Type': request.headers.get('Content-Type') || 'application/json',
            'Host': hostname,
            'Origin': request.headers.get('Origin') || '',
            'Cookie': request.headers.get('Cookie') || '',
            ...(request.headers.get('Authorization') ? { 'Authorization': request.headers.get('Authorization') } : {}),
            ...(request.headers.get('Range') ? { 'Range': request.headers.get('Range') } : {})
          },
          body: request.method !== 'GET' && request.method !== 'HEAD' ? await request.arrayBuffer() : undefined
        });
        const responseHeaders = new Headers(response.headers);
        responseHeaders.set('Access-Control-Allow-Origin', request.headers.get('Origin') || '*');
        responseHeaders.set('Access-Control-Allow-Credentials', 'true');
        return new Response(response.body, { status: response.status, headers: responseHeaders });
      } catch (e) {
        return new Response('API Error: ' + e.message, { status: 500 });
      }
    }

    // IMAGES: Proxy /images/ to /api/images/ (with Range support for video scrubbing)
    if (pathname.startsWith('/images/')) {
      return serveImage(request, ctx, pathname);
    }

    // KLANT-DASHBOARD op eigen domein: app direct serveren (geen redirect, geen fworks-branding)
    const directAdmin = DIRECT_ADMIN[hostname];
    if (directAdmin && pathname.startsWith('/static/')) {
      const response = await fetch(PREVIEW_URL + pathname + url.search);
      return new Response(response.body, { status: response.status, headers: response.headers });
    }
    if (directAdmin && ['/admin', '/admin/', '/mi-sitio', '/mi-sitio/'].includes(pathname)) {
      const response = await fetch(PREVIEW_URL + '/', { headers: { 'Accept': 'text/html' } });
      const page = new Response(response.body, { status: 200, headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'no-cache, no-store, must-revalidate', 'X-Robots-Tag': 'noindex, nofollow' } });
      return new HTMLRewriter()
        .on('title', { element(el) { el.setInnerContent(directAdmin.title); } })
        .on('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="shortcut icon"]', { element(el) { el.setAttribute('href', directAdmin.icon); } })
        .on('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], meta[name="author"], link[rel="canonical"]', { element(el) { el.remove(); } })
        .transform(page);
    }

    // SEO FILES
    if (pathname === '/robots.txt' || pathname === '/sitemap.xml') {
      const apiUrl = PREVIEW_URL + '/api' + pathname + '?host=' + encodeURIComponent(hostname);
      try {
        const response = await fetch(apiUrl);
        return new Response(response.body, { headers: { 'Content-Type': pathname === '/robots.txt' ? 'text/plain' : 'application/xml', 'Cache-Control': 'public, max-age=86400' } });
      } catch (e) {
        return new Response('Error fetching ' + pathname, { status: 500 });
      }
    }

    // FWorksBuilders.com /admin -> redirect to emergent.host admin
    if ((hostname === 'fworksbuilders.com' || hostname === 'www.fworksbuilders.com') && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
      return Response.redirect(PREVIEW_URL + pathname + url.search, 302);
    }

    // FWorksBuilders.com /static -> proxy for admin assets
    if ((hostname === 'fworksbuilders.com' || hostname === 'www.fworksbuilders.com') && pathname.startsWith('/static/')) {
      const targetUrl = PREVIEW_URL + pathname + url.search;
      try {
        const response = await fetch(targetUrl, {
          method: request.method,
          headers: {
            'Accept': request.headers.get('Accept') || '*/*',
            'Accept-Encoding': request.headers.get('Accept-Encoding') || 'gzip, deflate, br',
            'User-Agent': request.headers.get('User-Agent') || 'Mozilla/5.0'
          }
        });
        const newHeaders = new Headers(response.headers);
        if (pathname.endsWith('.js')) newHeaders.set('Content-Type', 'application/javascript');
        else if (pathname.endsWith('.css')) newHeaders.set('Content-Type', 'text/css');
        return new Response(response.body, { status: response.status, headers: newHeaders });
      } catch (e) {
        return new Response('Error loading admin: ' + e.message, { status: 500 });
      }
    }

    // Restaurant /admin -> restaurant login
    if (sitePath !== '/site/fworks' && (pathname === '/admin' || pathname === '/admin/')) {
      const siteSlug = sitePath.replace('/site/', '');
      return Response.redirect(PREVIEW_URL + '/restaurant-login?site=' + siteSlug, 302);
    }

    // APP-BESTANDEN (JS, CSS, iconen, video's): rechtstreeks doorgeven
    if (pathname.startsWith('/static/') || pathname.startsWith('/videos/') || /\.[a-z0-9]{2,5}$/i.test(pathname)) {
      const assetHeaders = {};
      const range = request.headers.get('Range');
      if (range) assetHeaders['Range'] = range;
      const response = await fetch(PREVIEW_URL + pathname + url.search, { headers: assetHeaders });
      const h = new Headers(response.headers);
      h.delete('x-frame-options');
      if (pathname.endsWith('.js')) h.set('Content-Type', 'application/javascript');
      else if (pathname.endsWith('.css')) h.set('Content-Type', 'text/css');
      return new Response(response.body, { status: response.status, headers: h });
    }

    // PAGINA'S: de app rechtstreeks serveren op het eigen domein (geen iframe meer)
    const siteTitle = SITE_TITLES[sitePath] || '';
    const siteDescription = SITE_DESCRIPTIONS[sitePath] || '';
    const shell = await fetch(PREVIEW_URL + '/', { headers: { 'Accept': 'text/html' } });
    const page = new Response(shell.body, { status: 200, headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'no-cache, no-store, must-revalidate' } });
    const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const meta = siteDescription
      ? `<meta name="description" content="${esc(siteDescription)}"><meta property="og:title" content="${esc(siteTitle)}"><meta property="og:description" content="${esc(siteDescription)}"><meta property="og:type" content="website"><meta property="og:url" content="${url.origin}${pathname}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(siteTitle)}"><meta name="twitter:description" content="${esc(siteDescription)}">`
      : '';
    return new HTMLRewriter()
      .on('title', { element(el) { if (siteTitle) el.setInnerContent(siteTitle); } })
      .on('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]', { element(el) { el.remove(); } })
      .on('head', { element(el) { el.append(meta + `<link rel="canonical" href="${url.origin}${pathname}">`, { html: true }); } })
      .transform(page);
  }
};
