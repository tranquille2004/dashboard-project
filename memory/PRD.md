# PRD — Multi-tenant Fworks Platform

## Original problem statement
React + FastAPI multi-tenant app routing 13+ domains via a Cloudflare Worker reverse-proxy. Includes super-admin & client-admin dashboards, JotForm integrations, dynamic Fworks portfolio, and tenant-specific pages (booking, menus, Bambino Box).

## User preferences
- **Language**: Dutch (Nederlands) — ALWAYS reply in Dutch.
- **Production**: User deploys via Cloudflare Worker. Never share raw preview URLs publicly.

## Architecture
- `frontend/src/App.js`: hostname → tenant component routing
- `backend/server.py`: FastAPI monolith (DB, analytics, PDF, cron, media)
- `docs/cloudflare-worker-final.js`: production proxy script
- `frontend/src/sites/<tenant>/`: per-tenant components

## Tenants in super dashboard (sites collection)
cantina, bottega, ascoli, mercato, tracemaster, theobeans, fworks, smeralda,
albertopantoja, hoteldelpacifico, ilsiciliano, sanfrancisco, **rccb** (added 2026-02)

## Recent changes
- 2026-02: Alberto Pantoja — "Pre-Candidato" → "Candidato" in ES/FR/EN (hero medallion + bio paragraphs), Lista 16 · Amigo → Lista 17 · PSE, new PSE_Lista_17.png logo added in hero next to medallion, main profile photo updated to IMG-20260814-WA0076.jpg
- 2026-02: Added RCCB Group to super-admin sites seed (`site_rccb`)
- 2026-02: Fixed Menu page middle photo cropping (Emanuele now visible via `object-[75%_25%]`)
- Bambino Box "Grazie" page + JotForm iframe
- Site-aware Site Admin Dashboard (themes/logos by slug)
- Il Siciliano admin: opening hours pickers, contact editor, 26 gallery photos seed
- Fworksbuilders: pricing 100, Step 1 text update, RCCB added to portfolio
- Il Siciliano UI: Reviews page (Maps embed), Hero 4-photo grid, 3D mobile buttons, WhatsApp footer
- Cloudflare Worker: ilsiciliano-santodomingo.com + rccbgroup.com live + .be→.com 301

## Backlog
- **P2** Refactor `server.py` (4400+ lines) into `/app/backend/routes/` modules
- **P2** Split `App.js` routing
- **User action**: deploy updated `cloudflare-worker-final.js` to Cloudflare

## Credentials
See `/app/memory/test_credentials.md`

## 2026-06 Update
- SF Caballos: "Paseo en Carroza" photo replaced with user photo (caballos-carroza.jpg, uploaded to Object Storage). Waiting for 2 more photos (Paseo a Caballo, Sesión de Fotos). Hero unchanged.
- Fixed backend lint (insert_one copies, bare except).
- Pending P1: dynamic opening hours Cantina/Mercato/Ascoli.
- SF Caballos: "Sesión de Fotos con Caballo" photo replaced (caballos-fotos.jpg, Object Storage). Only "Paseo a Caballo" (gallery-05.jpg) still waiting. Upload helper: /app/memory/scripts/upload_sf.py <public path>
- Image speed: backend in-memory LRU cache in serve_image (200MB total, 3MB/item) + Worker edge cache (caches.default) via serveImage() in docs/cloudflare-worker-final.js — user must paste worker into Cloudflare. Applies to all sites.
- Image speed fix 2: all hardcoded "/images/..." paths in frontend/src (740 in 65 files) now point directly to "/api/images/..." (prod used to first fetch /images -> HTML, then rewrite via index.html observer = wasted request). Verified 0 broken images on all 13 sites in preview.
- USER RULE: ALWAYS send the COMPLETE Cloudflare Worker code (whole file) in chat, never partial snippets/diffs.
- WebP: all 1176 site images converted (webp in storage at fworks-sites/webp/<rel>.webp, list in backend/webp_manifest.json). New route /api/img/{path} serves webp variant else falls back to /api/images. Frontend now uses /api/img/ everywhere (new URLs bust old CF cache).
- Admin uploads (/api/site-admin/upload) auto-convert to WebP max 1920px (limit 25MB).
- RULE: for every new photo use /app/memory/scripts/add_photo.py <url> <rel.jpg> (saves jpg, uploads jpg+webp, updates manifest). Restart backend after manifest change.
- SF Caballos hero = caballos-portada.jpg (horse statue). Cards eager-loaded.
- Theobeans Home: new plantation video section under hero (theobeans/video/plantage.mp4 10s 720p muted loop, poster webp), texts plantationLabel/Title/Text in 5 langs in data/mock.js. ffmpeg via imageio-ffmpeg python pkg.
- ROOT CAUSE slow images (fixed): sync get_object() inside async serve_image blocked event loop -> all image requests serialized. Now asyncio.to_thread + pooled requests.Session. 20 parallel uncached: 3.7s staircase -> ~0.6s.
- Theobeans Home (revised): separate video section REMOVED; hero now uses components/HeroMedia.jsx: photo w/ Ken Burns 6s -> crossfade to plantage video (mp4+webm, 10s) -> back to photo, loop. Same warm overlay.
- Theobeans hero video v2: plantage-v2.mp4/webm = first 10s (calmest per motion analysis), deshake stabilized, full vertical video centered over blurred landscape fill 1280x720.
- SF Quiénes Somos (About.jsx): photo replaced with quienes-somos.jpg (rider on brown horse). Fixed preview compile error: null guard in frontend/plugins/visual-edits/babel-metadata-plugin.js (importPath.parentPath.parentPath).
- SF Hospedaje hero: hospedaje-portada.jpg (hammock gazebo + jacuzzi), objectPosition center 60%.
- SF Hospedaje plans now have per-plan img field: escapada=hospedaje-escapada.jpg (room view on hammock), familiar=gallery-04.jpg.
- RULE (user): keep photos light. add_photo.py defaults now max 1600px, jpg q74, webp q68. Cards: use max 1000px. All SF custom photos re-made as *-sm.jpg (cards 45-88KB, heroes ~160-177KB webp).
- SF Restaurante hero: restaurante-portada-sm.jpg (El Olivo building). NOTE: user often checks live before deploy finishes; verified live bundle had all photos on 2026-10-30.
- SF Animales grid: 8 photos (kept gallery-12/19/20 = old pos 3,10,11; added animales-1..5-sm.jpg: pony, ducks x2, rooster, couple+swans).
- SF Actividades: extras now have img field. Bicicleta Aérea = gallery-22 (sky bike tower, moved from Pase del Día). Pase del Día = gallery-16 (pool). Extras Caballo/Carroza/Columpio still show gallery-23/24/25 (swans/ducks) - suggested to user to fix.
- SF: global PageLightbox (components/PageLightbox.jsx) wraps Routes: click any content img (not in a/button/[data-no-lightbox], >=120px) -> fullscreen, prev/next, keys, swipe, counter. Gallery page excluded (own lightbox). Actividades Carroza = actividades-carroza-sm.jpg. Animales now 10 photos (+animales-6/7: ostriches, mini pony), grid lg 5 cols.
- SF Actividades Columpio Extremo = actividades-columpio-sm.jpg
- SF Actividades Pase del Día image = actividades-pase-sm.jpg (family in pool)
- SF Actividades Paseo a Caballo = actividades-caballo-sm.jpg (pos center 62%). Extras support pos.
- (update) Paseo a Caballo now actividades-caballo2-sm.jpg (cropped sky away), pos center 30%.
- SF Animales: +animales-8-sm.jpg (family with llamas) first, wide col-span-2; grid lg 4 cols (11 photos = 12 slots).
- SF Actividades hero = actividades-portada-sm.jpg (tower+sky bike, 1300px).
- SF Actividades Bicicleta Aérea = actividades-bicicleta-sm.jpg
- SF Restaurante: "Nuestros Platos" gallery (restaurante-1..5-sm.jpg, 900px vertical, 5 cols) between cards and WhatsApp button; title in 5 langs.
- SF Restaurante gallery now 7 photos (+restaurante-6/7: strawberry drinks, steak), flex-wrap centered 4 per row on desktop.
- 2026-10-30: SF approved -> IN_CONSTRUCTION emptied in worker; user must paste worker. Pending: Animales hero = llama photo (not done yet).
- Backend startup warms all SF webp images into memory (warm_image_cache in server.py, 120 imgs ~13MB) -> first visitor no storage roundtrip.
- SF Animales hero = animales-portada-sm.jpg (two llamas).
- SF client dashboard: login /restaurant-login?site=sanfrancisco (or domain/admin) admin@sanfrancisco-haciendaturistica.com / sanfrancisco123 -> generic SiteAdminDashboard delegates to SanFranciscoAdminDashboard. Tabs "Fotos de la web" & "Contacto y precios" (admin/SFContentEditor.jsx) save site_configs.content via PUT /api/site-admin/content; public GET /api/public/content/{slug}; SF pages read via contexts/SFContentContext.jsx (defaults = current photos). Activity/room card photos not yet editable.
- ChocoRoute: /site/chocoroute (6 langs), forms -> /api/public/contact site=chocoroute (fworks@mail.be; Resend test mode so only stored in contact_submissions). Worker mapping chocoroute.fworksbuilders.com added in docs/cloudflare-worker-final.js.
- ChocoRoute v2: pages /sobre-mi (About, photo from content.about), /preguntas (FAQ 6 Qs), Trips section on Home (content.trips, countdown), prices override (content.prices). Texts in i18n-extra.js. Admin: admin@chocoroute.com / chocoroute123 via /restaurant-login?site=chocoroute -> ChocoRouteAdmin (Dutch: Reizen, Over mij, Prijzen, Aanvragen via GET /api/site-admin/submissions).
- ChocoRoute v3 (2026-11): all texts in "we" form (company voice); footer RUC 1759884990001 + small fworks logo; Trips now text only ("every 4 months", no dates/countdown, admin trips tab removed); new Knowledge centre /conocimiento (EU rules, 6-step roadmap, market info) + 4 articles /conocimiento/:slug (eudr, cadmio, etiqueta-ue, mercados-europa), content in knowledge/{lang}.js; About route /sobre-nosotros (alias /sobre-mi). Tested iteration_14 (100%). User uses only the emergent.host URL (no subdomain needed).
- ChocoRoute v4: Home Exportcheck (5 questions, score/10, tips, CTA, nothing stored) + Client stories block (3 built-in examples labelled "Voorbeeld" until real stories are saved in admin tab "Klantverhalen", content.stories). Texts in i18n-home2.js. User asked for unlabelled fake stories; declined for honesty/legal reasons, labelled examples used. Tested iteration_15 (100%).

- Backlog: dynamic opening hours for Cantina/Mercato/Ascoli (P1); Resend domain verification (P1, user action); split server.py (P2).

- ChocoRoute v5: wording widened from bars to all finished chocolate products; Home 'Products' chips block (incl. bonbons = pralines in Belgium), components/Products.jsx, texts in i18n-home2.js products.
- ChocoRoute v6: booking form removed from Contact (only message form). All 'Gratis gesprek' CTAs (CallLink in ChocoRouteApp.jsx) open WhatsApp Ecuador +593989013622 with prefilled contact.waCall text per language.
- ChocoRoute v7: GET /api/public/geo (visitor IP -> ip-api.com, in-memory cache, returns {country, europe}); frontend picks WhatsApp EU (+32494516064) for European visitors else EC, cached in sessionStorage cr_wa; used by CallLink + floating button. New standalone page /site/chocoroute/exportcheck + 'share via WhatsApp' link in the check.
- ChocoRoute v8: Exportcheck result has 'Stuur mijn resultaat via WhatsApp' (optional name/company field; message = score, level, answer per question via check.shorts) sent to geo-selected WhatsApp number.
- ChocoRoute v9 (live domain): chocoroute.com + www mapped in docs/cloudflare-worker-final.js (SITE_MAPPING + SITE_DESCRIPTIONS), backend DOMAIN->slug map + SITE_SEO_DATA (sitemap/robots verified), share link now https://chocoroute.com/exportcheck. User must add Custom Domains in Cloudflare worker site-proxy-new and redeploy.
- ChocoRoute v10: gold 'Exportcheck' pill in nav (cr-nav-exportcheck -> /exportcheck); header wrap 1340px, burger <=1320px; bonbons label 'Bonbons / pralines'.
- USER RULE: when the Cloudflare worker changes, ALWAYS send the COMPLETE contents of /app/docs/cloudflare-worker-final.js in chat (never partial line edits). User pastes it in Cloudflare > Workers & Pages > site-proxy-new > Edit code > replace all > Deploy.
- Bottega: fixed notice 'Op maandagavond hebben we geen pizza's' (6 langs, NoPizzaMonday in BottegaApp.js) under opening hours on home + /openingstijden. PENDING: SEO findings (all sitemaps return fworks pages because CF Worker can't override Host header -> use ?host= in worker; most sites lack meta description; iframe content not indexed under own domain) - user hasn't chosen fix yet.
- Super dashboard domains: sync_official_domains() on startup sets official domains (ilsiciliano, sanfrancisco, rccb, chocoroute) and removes temporary *.fworksbuilders.com entries; seed lists updated too. Worker keeps temp subdomain routing (harmless).
- Smeralda: titles Prijzen 2027 (6 langs, prices unchanged); mobilhome hidden via SHOW_MOBILHOME=false in SmeraldaApp.js (apartments section, price card, gallery tab, booking list); breakfast €15 pp; pets line -> 'Wij aanvaarden geen huisdieren'. Announcement banner (shared components/AnnouncementBanner.js) made slimmer.
- NEW SITE Solaeti Properties (/site/solaeti): real-estate Costa Blanca, 6 langs (fr,es,en,nl,de,ru), properties in content.properties managed via SolaetiAdmin (French UI, photo upload to images/solaeti/properties), 4 labelled sample listings until real ones exist, WhatsApp +34691552296, contact form site=solaeti -> fworks@mail.be (client email unknown). No domain yet. Tested iteration_16 + fixes (load race, sticky header, nav active, French login).
- Solaeti temp domain solaeti.fworksbuilders.com (worker mapping/title/description, backend DOMAIN map, SEO, site domains). Worker robots/sitemap now fetch with ?host= (fixes all sitemaps showing fworks pages). Full worker code sent to user.

## 2026-06 Solaeti hero video
- Homepage hero now plays a looping, muted video of the Benidorm skyline (Pexels 29257861, trimmed to 30s, 4MB) at /frontend/public/videos/solaeti-benidorm.mp4 with a still poster image, on desktop and mobile.
- DNS note: every new *.fworksbuilders.com subdomain needs a Cloudflare Custom Domain (or a DNS record + Worker route). ALWAYS tell the user this.
- Video trimmed (first 3s removed) -> /videos/solaeti-benidorm-v2.mp4
- Solaeti phone changed to +34 635 164 825 (i18n.js PHONE/PHONE_LABEL; WhatsApp, call and footer all use it)
- "We also speak Russian" badge in 6 languages (key speakRu) on the homepage hero and the contact page
- Learning: the preview visual editor wraps text in <span>; never style a bare "span" selector, use a class instead
- Hero video now only the stable last part (from 19.4s, 7.6s, plays on repeat) -> /videos/solaeti-benidorm-v3.mp4. The drone shift at 18-19s is cut out.

## 2026-06 Alberto Pantoja campaign video
- The round profile photo in the hero is replaced by the campaign video "17" (/images/albertopantoja/campaign-17.mp4, with music), shown in full inside the circle with a blurred copy of the video behind it. It starts muted; a red "Activar sonido" button turns the music on and pauses the campaign song player. The existing background video is unchanged.

## 2026-06 Custom domains blank (x-frame-options SAMEORIGIN) - FIXED
- Production hosting now sends x-frame-options: SAMEORIGIN, so the iframe in the Cloudflare Worker showed a white page on ALL custom domains.
- Fix: the Worker (docs/cloudflare-worker-final.js) now passes the app through directly (index.html with a per-site title and meta tags via HTMLRewriter; /static, /videos and files with an extension go straight to the app). The iframe is gone.
- App.js DOMAIN_MAPPING and CustomDomainRouter now include solaeti, chocoroute and ilsiciliano-santodomingo.com.
- Every site picks its basePath from the URL (starts with /site/ = preview, otherwise custom domain) instead of a list of domain names.
- Simulated with Playwright route interception: all 15 domains render and nav links work; the /site/ paths still work.
- Open: albertopantoja.ec and chocoroute.fworksbuilders.com have no DNS record; www.rccbgroup.be gives a 403.

## 2026-06 Monitoring + Alberto
- background_health_check (APScheduler, every 5 min) now uses probe_site(): checks the page, the blocked iframe (x-frame-options), the main JS file and /api/health. A failure is checked again after 45s. Sends ONE mail for all sites that go down and ONE mail when they recover (alert_type "recovered") to tranquille2004@gmail.com. Only the live app mails (MONGO_URL without localhost).
- Limitation: if the whole app is down, this check cannot mail either. Recommended: a free external monitor (UptimeRobot) as a second safeguard.
- Alberto: the circle shows the photo again (campaign-17 video removed). The "Canción de campaña" player is still there.

## 2026-06 www.solaetiproperties.com
- New domain in: App.js DOMAIN_MAPPING, server.py DOMAIN_SLUG_MAP, SITE_SEO_DATA, seed, sync_official_domains, Billing.js DOMAINS, fworks portfolio, Worker (301 from solaeti.fworksbuilders.com and the domain without www -> www).
- Fix: robots.txt/sitemap.xml now read ?host= BEFORE x-forwarded-host (the hosting header always made it return fworks).
- Fix: craco devServer static.watch=false (ENOSPC file-watcher limit was crashing the preview frontend).
