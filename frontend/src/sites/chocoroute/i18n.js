export const LANGS = [
  { code: 'es', label: 'ES' }, { code: 'en', label: 'EN' }, { code: 'fr', label: 'FR' },
  { code: 'nl', label: 'NL' }, { code: 'de', label: 'DE' }, { code: 'it', label: 'IT' },
];

export const CONTACT = {
  whatsappEc: '593989013622', whatsappEcLabel: '+593 98 901 3622',
  whatsappEu: '32494516064', whatsappEuLabel: '+32 494 51 60 64',
  email: 'fworks@mail.be',
  ruc: '1759884990001',
};

const es = {
  nav: { home: 'Inicio', services: 'Servicios', pricing: 'Tarifas', contact: 'Contacto', cta: 'Llamada gratuita' },
  home: {
    eyebrow: 'Export Consultants & Trade Facilitators',
    title: 'Su chocolate ecuatoriano, en las tiendas de Europa.',
    subtitle: 'ChocoRoute es el puente directo entre Ecuador y la Unión Europea. Nuestro equipo prepara su producto para cumplir las normas europeas y lo presenta personalmente a compradores en Europa.',
    cta1: 'Reservar llamada gratuita', cta2: 'Ver servicios',
    uspEyebrow: 'Nuestra ventaja única',
    uspTitle: 'Sus muestras viajan con nosotros, no por correo.',
    uspText: 'Tenemos presencia en Ecuador y nuestro equipo viaja a Europa cada cuatro meses. Llevamos sus muestras personalmente, bien acondicionadas. Sin riesgo de daños en el transporte ni pérdida de calidad. Los compradores europeos pueden ver, tocar y probar su chocolate directamente.',
    usp: [
      { t: 'Cada 4 meses en Europa', d: 'Visitas regulares a compradores, importadores y tiendas especializadas.' },
      { t: 'Muestras en perfecto estado', d: 'Transporte personal y acondicionado: el chocolate llega como salió de su fábrica.' },
      { t: 'Prueba directa', d: 'Los compradores prueban el producto en persona, lo que genera confianza y pedidos.' },
    ],
    stepsTitle: 'Cómo trabajamos juntos',
    steps: [
      { t: 'Dossier EU-proof', d: 'Revisamos etiquetas, ingredientes y empaque según las normas europeas.' },
      { t: 'Muestras a Europa', d: 'Llevamos y presentamos sus muestras a compradores seleccionados.' },
      { t: 'Pedidos y seguimiento', d: 'Acompañamos las primeras entregas y seguimos siendo su contacto en Europa.' },
    ],
    closingTitle: '¿Listo para dar el paso a Europa?',
    closingText: 'Hablemos 20 minutos, sin compromiso, sobre su producto y sus posibilidades.',
  },
  services: {
    eyebrow: 'Servicios', title: 'Su chocolate 100 % "EU-proof"',
    intro: 'Le ayudamos a cumplir todos los requisitos europeos a través de tres pilares.',
    pillars: [
      { badge: 'Obligatorio', t: 'Conformidad europea del producto', items: [
        { t: 'Etiquetado y alérgenos (UE 1169/2011)', d: 'Traducción y control de la lista de ingredientes y la tabla nutricional (francés, neerlandés o alemán), incluido el formato obligatorio en negrita para los alérgenos.' },
        { t: 'Directiva europea del chocolate', d: 'Verificamos que sus productos de chocolate cumplan las estrictas definiciones europeas de contenido de cacao y grasas.' },
        { t: 'Cadmio y deforestación (EUDR)', d: 'Controlamos los límites europeos de cadmio y preparamos los datos de trazabilidad y geolocalización que exige el reglamento contra la deforestación.' },
      ] },
      { badge: 'Requisito B2B', t: 'Seguridad alimentaria a nivel de fábrica', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Acompañamiento y preparación para certificaciones reconocidas internacionalmente, exigidas por los supermercados y grandes importadores europeos.' },
      ] },
      { badge: 'Valor de marketing', t: 'Sellos comerciales', items: [
        { t: 'Logo Orgánico de la UE (Euro-hoja)', d: 'Acompañamiento del proceso: el 95 % de todos los ingredientes agrícolas debe tener certificación orgánica.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Orientación para obtener sellos que aumentan el valor de su marca en Europa.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tarifas', title: 'Un modelo híbrido, justo y transparente',
    intro: 'Basado en el crecimiento mutuo y en limitar el riesgo para el microempresario.',
    setup: { t: 'Cumplimiento UE y dossier', tag: 'Pago único', price: '$250 – $500 USD', d: 'Según el tamaño de la empresa. Incluye dejar el dossier, los ingredientes y el empaque totalmente "EU-proof".' },
    samples: { t: 'Servicio de muestras', tag: 'Por viaje', price: '$50 – $100 USD', d: 'Por lote. Incluye la manipulación, el transporte personal y la presentación de las muestras a compradores en Europa.' },
    commission: { t: 'Comisión de éxito', tag: 'Agencia comercial continua', d: 'Una comisión sobre los pedidos que llegan a través de nuestra red europea. Seguimos siendo su contacto activo, solucionador de problemas y guardián de la calidad en Europa. Para premiar el crecimiento, la tarifa baja con el tiempo por cada cliente:' },
    years: [
      { y: 'Año 1', p: '10 %', d: 'Fase intensiva de arranque: coordinación de las primeras entregas y gestión intensiva de clientes.' },
      { y: 'Año 2', p: '7 %', d: 'La logística fluye; el enfoque pasa a la relación y a ampliar el surtido.' },
      { y: 'Desde el año 3', p: '5 %', d: 'Nuestro papel permanente como su contacto y representante local en Europa.' },
    ],
    cta: 'Pedir una propuesta',
  },
  contact: {
    eyebrow: 'Contacto', title: 'Hablemos de su chocolate',
    intro: 'Escríbanos, contáctenos por WhatsApp o reserve una llamada gratuita de presentación.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Enviar un mensaje', bookTitle: 'Llamada gratuita de presentación',
    bookIntro: 'Elija el día y la hora que prefiera (hora de Ecuador). Le confirmaremos la cita por correo o WhatsApp.',
    name: 'Nombre', company: 'Empresa / marca', email: 'Correo electrónico', phone: 'Teléfono / WhatsApp', message: 'Mensaje',
    date: 'Fecha preferida', time: 'Hora preferida',
    send: 'Enviar mensaje', book: 'Solicitar llamada', sending: 'Enviando…',
    ok: '¡Gracias! Le responderemos lo antes posible.', okBook: '¡Gracias! Le confirmaremos la cita muy pronto.', error: 'No se pudo enviar. Inténtelo de nuevo o escríbanos por WhatsApp.',
    waCall: 'Hola, me gustaría reservar una llamada gratuita de presentación con ChocoRoute.',
    waText: 'Hola, me interesa exportar mi chocolate a Europa con ChocoRoute.',
  },
  footer: { tagline: 'El puente directo entre Ecuador y Europa para el chocolate artesanal.', rights: 'Todos los derechos reservados.', by: 'Diseñado por' },
};

const en = {
  nav: { home: 'Home', services: 'Services', pricing: 'Pricing', contact: 'Contact', cta: 'Free call' },
  home: {
    eyebrow: 'Export Consultants & Trade Facilitators',
    title: 'Your Ecuadorian chocolate, on European shelves.',
    subtitle: 'ChocoRoute is the direct bridge between Ecuador and the European Union. Our team makes your product compliant with EU rules and presents it in person to buyers in Europe.',
    cta1: 'Book a free call', cta2: 'View services',
    uspEyebrow: 'Our unique advantage',
    uspTitle: 'Your samples travel with us, not by post.',
    uspText: 'We are based in Ecuador and our team travels to Europe every four months. We carry your samples personally, properly conditioned. No risk of transport damage or loss of quality. European buyers can see, feel and taste your chocolate directly.',
    usp: [
      { t: 'In Europe every 4 months', d: 'Regular visits to buyers, importers and specialty shops.' },
      { t: 'Samples in perfect condition', d: 'Personal, conditioned transport: the chocolate arrives as it left your factory.' },
      { t: 'Direct tasting', d: 'Buyers taste the product in person, which builds trust and orders.' },
    ],
    stepsTitle: 'How we work together',
    steps: [
      { t: 'EU-proof dossier', d: 'We review labels, ingredients and packaging against EU rules.' },
      { t: 'Samples to Europe', d: 'We carry and present your samples to selected buyers.' },
      { t: 'Orders & follow-up', d: 'We guide the first deliveries and remain your contact in Europe.' },
    ],
    closingTitle: 'Ready to take the step to Europe?',
    closingText: "Let's talk for 20 minutes, free of obligation, about your product and its potential.",
  },
  services: {
    eyebrow: 'Services', title: 'Your chocolate 100% "EU-proof"',
    intro: 'We help you meet every European requirement through three pillars.',
    pillars: [
      { badge: 'Mandatory', t: 'European product compliance', items: [
        { t: 'Labelling & allergens (EU 1169/2011)', d: 'Translating and checking ingredient lists and nutrition tables (French, Dutch or German), including the mandatory emphasis of allergens.' },
        { t: 'EU Chocolate Directive', d: 'Checking that your chocolate products meet the strict European definitions for cocoa and fat content.' },
        { t: 'Cadmium & deforestation (EUDR)', d: 'We check the EU cadmium limits and prepare the traceability and geolocation data required by the deforestation regulation.' },
      ] },
      { badge: 'B2B requirement', t: 'Food safety at factory level', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Guidance and preparation for internationally recognised certifications, required by European supermarkets and major importers.' },
      ] },
      { badge: 'Marketing value', t: 'Commercial labels', items: [
        { t: 'EU Organic logo (Euro-leaf)', d: 'Guiding the process: 95% of all agricultural ingredients must be certified organic.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Guidance towards labels that raise the value of your brand in Europe.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Pricing', title: 'A fair and transparent hybrid model',
    intro: 'Based on mutual growth and limiting the risk for the micro-entrepreneur.',
    setup: { t: 'EU compliance & dossier setup', tag: 'One-time', price: '$250 – $500 USD', d: 'Depending on company size. Covers making your dossier, ingredients and packaging fully "EU-proof".' },
    samples: { t: 'Sample service', tag: 'Per trip', price: '$50 – $100 USD', d: 'Per batch. Covers handling, personal transport and presenting the samples to potential buyers in Europe.' },
    commission: { t: 'Success commission', tag: 'Ongoing trade agency', d: 'A performance commission on orders coming in through our European network. We remain your active contact, problem solver and quality guardian in Europe. To reward growth, the rate decreases per client relationship:' },
    years: [
      { y: 'Year 1', p: '10%', d: 'Intensive start-up phase: coordinating the first deliveries and intensive client management.' },
      { y: 'Year 2', p: '7%', d: 'Logistics run smoothly; focus shifts to relationship management and range expansion.' },
      { y: 'From year 3', p: '5%', d: 'Our permanent role as your local European contact and representative.' },
    ],
    cta: 'Request a proposal',
  },
  contact: {
    eyebrow: 'Contact', title: "Let's talk about your chocolate",
    intro: 'Write to us, message us on WhatsApp or book a free introductory call.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europe',
    formTitle: 'Send a message', bookTitle: 'Free introductory call',
    bookIntro: 'Choose your preferred day and time (Ecuador time). We will confirm the appointment by email or WhatsApp.',
    name: 'Name', company: 'Company / brand', email: 'Email', phone: 'Phone / WhatsApp', message: 'Message',
    date: 'Preferred date', time: 'Preferred time',
    send: 'Send message', book: 'Request call', sending: 'Sending…',
    ok: 'Thank you! We will reply as soon as possible.', okBook: 'Thank you! We will confirm the appointment shortly.', error: 'Could not send. Please try again or message us on WhatsApp.',
    waCall: 'Hello, I would like to book a free introductory call with ChocoRoute.',
    waText: "Hello, I'm interested in exporting my chocolate to Europe with ChocoRoute.",
  },
  footer: { tagline: 'The direct bridge between Ecuador and Europe for craft chocolate.', rights: 'All rights reserved.', by: 'Designed by' },
};

const fr = {
  nav: { home: 'Accueil', services: 'Services', pricing: 'Tarifs', contact: 'Contact', cta: 'Appel gratuit' },
  home: {
    eyebrow: 'Export Consultants & Trade Facilitators',
    title: 'Votre chocolat équatorien, dans les rayons européens.',
    subtitle: "ChocoRoute est le pont direct entre l'Équateur et l'Union européenne. Notre équipe rend votre produit conforme aux règles européennes et le présente en personne aux acheteurs en Europe.",
    cta1: 'Réserver un appel gratuit', cta2: 'Voir les services',
    uspEyebrow: 'Notre atout unique',
    uspTitle: 'Vos échantillons voyagent avec nous, pas par la poste.',
    uspText: "Nous sommes présents en Équateur et notre équipe se rend en Europe tous les quatre mois. Nous emportons vos échantillons personnellement, bien conditionnés. Aucun risque de dommage pendant le transport ni de perte de qualité. Les acheteurs européens peuvent voir, toucher et goûter votre chocolat directement.",
    usp: [
      { t: 'En Europe tous les 4 mois', d: 'Visites régulières aux acheteurs, importateurs et épiceries fines.' },
      { t: 'Échantillons en parfait état', d: "Transport personnel et conditionné : le chocolat arrive tel qu'il a quitté votre atelier." },
      { t: 'Dégustation directe', d: 'Les acheteurs goûtent le produit en personne, ce qui crée la confiance et les commandes.' },
    ],
    stepsTitle: 'Comment nous travaillons ensemble',
    steps: [
      { t: 'Dossier EU-proof', d: 'Nous vérifions étiquettes, ingrédients et emballage selon les règles européennes.' },
      { t: 'Échantillons en Europe', d: 'Nous emportons et présentons vos échantillons à des acheteurs sélectionnés.' },
      { t: 'Commandes et suivi', d: 'Nous accompagnons les premières livraisons et restons votre contact en Europe.' },
    ],
    closingTitle: "Prêt à passer le cap de l'Europe ?",
    closingText: 'Parlons 20 minutes, sans engagement, de votre produit et de son potentiel.',
  },
  services: {
    eyebrow: 'Services', title: 'Votre chocolat 100 % « EU-proof »',
    intro: 'Nous vous aidons à remplir toutes les exigences européennes grâce à trois piliers.',
    pillars: [
      { badge: 'Obligatoire', t: 'Conformité européenne du produit', items: [
        { t: 'Étiquetage et allergènes (UE 1169/2011)', d: 'Traduction et contrôle des listes d’ingrédients et des tableaux nutritionnels (français, néerlandais ou allemand), y compris la mise en évidence obligatoire des allergènes.' },
        { t: 'Directive européenne sur le chocolat', d: 'Vérification que vos produits chocolatés respectent les définitions européennes strictes de teneur en cacao et en matières grasses.' },
        { t: 'Cadmium et déforestation (RDUE)', d: 'Nous contrôlons les limites européennes de cadmium et préparons les données de traçabilité et de géolocalisation exigées par le règlement sur la déforestation.' },
      ] },
      { badge: 'Exigence B2B', t: 'Sécurité alimentaire au niveau de l’usine', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Accompagnement et préparation aux certifications internationales exigées par les supermarchés et grands importateurs européens.' },
      ] },
      { badge: 'Valeur marketing', t: 'Labels commerciaux', items: [
        { t: 'Logo Bio de l’UE (Eurofeuille)', d: 'Accompagnement du processus : 95 % des ingrédients agricoles doivent être certifiés biologiques.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Accompagnement vers des labels qui augmentent la valeur de votre marque en Europe.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tarifs', title: 'Un modèle hybride, juste et transparent',
    intro: 'Fondé sur la croissance mutuelle et la limitation des risques pour le micro-entrepreneur.',
    setup: { t: 'Conformité UE et dossier', tag: 'Unique', price: '250 – 500 USD', d: "Selon la taille de l'entreprise. Couvre la mise en conformité complète du dossier, des ingrédients et de l'emballage." },
    samples: { t: 'Service échantillons', tag: 'Par voyage', price: '50 – 100 USD', d: 'Par lot. Couvre la manutention, le transport personnel et la présentation des échantillons aux acheteurs en Europe.' },
    commission: { t: 'Commission de succès', tag: 'Agence commerciale continue', d: 'Une commission sur les commandes obtenues via notre réseau européen. Nous restons votre contact actif, votre solution aux problèmes et le gardien de la qualité en Europe. Pour récompenser la croissance, le taux diminue par relation client :' },
    years: [
      { y: 'Année 1', p: '10 %', d: 'Phase de démarrage intensive : coordination des premières livraisons et gestion client intensive.' },
      { y: 'Année 2', p: '7 %', d: "La logistique est rodée ; l'accent passe à la relation et à l'élargissement de la gamme." },
      { y: "À partir de l'année 3", p: '5 %', d: 'Notre rôle permanent de contact et représentant local en Europe.' },
    ],
    cta: 'Demander une proposition',
  },
  contact: {
    eyebrow: 'Contact', title: 'Parlons de votre chocolat',
    intro: 'Écrivez-nous, contactez-nous sur WhatsApp ou réservez un appel de présentation gratuit.',
    whatsapp: 'WhatsApp', ecuador: 'Équateur', europe: 'Europe',
    formTitle: 'Envoyer un message', bookTitle: 'Appel de présentation gratuit',
    bookIntro: "Choisissez le jour et l'heure qui vous conviennent (heure de l'Équateur). Nous vous confirmerons le rendez-vous par e-mail ou WhatsApp.",
    name: 'Nom', company: 'Entreprise / marque', email: 'E-mail', phone: 'Téléphone / WhatsApp', message: 'Message',
    date: 'Date souhaitée', time: 'Heure souhaitée',
    send: 'Envoyer', book: "Demander l'appel", sending: 'Envoi…',
    ok: 'Merci ! Nous vous répondons au plus vite.', okBook: 'Merci ! Nous vous confirmons le rendez-vous très bientôt.', error: "L'envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.",
    waCall: 'Bonjour, je souhaite réserver un appel de présentation gratuit avec ChocoRoute.',
    waText: "Bonjour, je souhaite exporter mon chocolat vers l'Europe avec ChocoRoute.",
  },
  footer: { tagline: "Le pont direct entre l'Équateur et l'Europe pour le chocolat artisanal.", rights: 'Tous droits réservés.', by: 'Conçu par' },
};

const nl = {
  nav: { home: 'Home', services: 'Diensten', pricing: 'Tarieven', contact: 'Contact', cta: 'Gratis gesprek' },
  home: {
    eyebrow: 'Export Consultants & Trade Facilitators',
    title: 'Uw Ecuadoraanse chocolade, in de Europese winkelrekken.',
    subtitle: 'ChocoRoute is de directe brug tussen Ecuador en de Europese Unie. Ons team maakt uw product EU-conform en stelt het persoonlijk voor aan inkopers in Europa.',
    cta1: 'Gratis gesprek boeken', cta2: 'Bekijk diensten',
    uspEyebrow: 'Onze unieke kracht',
    uspTitle: 'Uw monsters reizen met ons mee, niet met de post.',
    uspText: 'Wij zijn gevestigd in Ecuador en ons team reist elke vier maanden naar Europa. We nemen uw productmonsters persoonlijk en geconditioneerd mee. Geen risico op transportschade of kwaliteitsverlies. Europese inkopers kunnen uw chocolade direct zien, voelen en proeven.',
    usp: [
      { t: 'Elke 4 maanden in Europa', d: 'Regelmatige bezoeken aan inkopers, importeurs en speciaalzaken.' },
      { t: 'Monsters in perfecte staat', d: 'Persoonlijk en geconditioneerd vervoer: de chocolade komt aan zoals hij uw atelier verliet.' },
      { t: 'Direct proeven', d: 'Inkopers proeven het product zelf, wat vertrouwen en bestellingen oplevert.' },
    ],
    stepsTitle: 'Zo werken we samen',
    steps: [
      { t: 'EU-proof dossier', d: 'We controleren etiketten, ingrediënten en verpakking volgens de Europese regels.' },
      { t: 'Monsters naar Europa', d: 'We nemen uw monsters mee en presenteren ze aan geselecteerde inkopers.' },
      { t: 'Orders & opvolging', d: 'We begeleiden de eerste leveringen en blijven uw aanspreekpunt in Europa.' },
    ],
    closingTitle: 'Klaar voor de stap naar Europa?',
    closingText: 'Laten we 20 minuten vrijblijvend praten over uw product en de mogelijkheden.',
  },
  services: {
    eyebrow: 'Diensten', title: 'Uw chocolade 100% "EU-proof"',
    intro: 'Wij helpen u aan alle Europese eisen te voldoen via drie pijlers.',
    pillars: [
      { badge: 'Verplicht', t: 'Europese productconformiteit', items: [
        { t: 'Etikettering & allergenen (EU 1169/2011)', d: 'Vertalen en controleren van ingrediëntenlijsten en voedingswaardetabellen (Frans, Nederlands of Duits), inclusief de verplichte benadrukking van allergenen.' },
        { t: 'De EU-Chocoladerichtlijn', d: 'Controleren of uw chocoladeproducten voldoen aan de strenge Europese definities voor cacao- en vetgehaltes.' },
        { t: 'Cadmium & ontbossing (EUDR)', d: 'We controleren de Europese cadmiumlimieten en bereiden de traceerbaarheids- en geolocatiegegevens voor die de ontbossingsverordening vraagt.' },
      ] },
      { badge: 'B2B-eis', t: 'Voedselveiligheid op fabrieksniveau', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Begeleiding en voorbereiding bij internationaal erkende certificaten die Europese supermarkten en grote importeurs verplicht eisen.' },
      ] },
      { badge: 'Marketingwaarde', t: 'Commerciële keurmerken', items: [
        { t: 'EU Biologisch logo (Euro-blaadje)', d: 'Begeleiding van het traject: 95% van de agrarische ingrediënten moet biologisch gecertificeerd zijn.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Begeleiding naar keurmerken die de waarde van uw merk in Europa verhogen.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tarieven', title: 'Een eerlijk en transparant hybride model',
    intro: 'Gebaseerd op wederzijdse groei en het beperken van risico’s voor de micro-ondernemer.',
    setup: { t: 'EU-compliance & dossier opstart', tag: 'Eenmalig', price: '$250 – $500 USD', d: 'Afhankelijk van de bedrijfsgrootte. Dekt het volledig EU-proof maken van het dossier, de ingrediënten en de verpakking.' },
    samples: { t: 'Monsterservice', tag: 'Per reis', price: '$50 – $100 USD', d: 'Per batch. Dekt de handling en het fysiek meenemen en presenteren van de monsters aan potentiële kopers in Europa.' },
    commission: { t: 'Succescommissie', tag: 'Doorlopend handelsagentschap', d: 'Een prestatiecommissie over de orders die via ons Europese netwerk binnenstromen. Wij blijven uw actieve aanspreekpunt, probleemoplosser en kwaliteitsbewaker in Europa. Om groei te belonen, daalt het tarief per klantrelatie:' },
    years: [
      { y: 'Jaar 1', p: '10%', d: 'Intensieve opstartfase, afstemming van de eerste leveringen en intensief klantbeheer.' },
      { y: 'Jaar 2', p: '7%', d: 'De logistiek loopt soepel, focus verschuift naar relatiebeheer en assortimentsuitbreiding.' },
      { y: 'Vanaf jaar 3', p: '5%', d: 'Onze permanente rol als uw lokale Europese contactpersoon en vertegenwoordiger.' },
    ],
    cta: 'Vraag een voorstel aan',
  },
  contact: {
    eyebrow: 'Contact', title: 'Laten we het over uw chocolade hebben',
    intro: 'Schrijf ons, stuur een WhatsApp of boek een gratis kennismakingsgesprek.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Stuur een bericht', bookTitle: 'Gratis kennismakingsgesprek',
    bookIntro: 'Kies de dag en het uur die u passen (Ecuadoraanse tijd). Wij bevestigen de afspraak per e-mail of WhatsApp.',
    name: 'Naam', company: 'Bedrijf / merk', email: 'E-mail', phone: 'Telefoon / WhatsApp', message: 'Bericht',
    date: 'Gewenste datum', time: 'Gewenst uur',
    send: 'Bericht versturen', book: 'Gesprek aanvragen', sending: 'Versturen…',
    ok: 'Bedankt! Wij antwoorden zo snel mogelijk.', okBook: 'Bedankt! Wij bevestigen de afspraak zeer binnenkort.', error: 'Versturen mislukt. Probeer opnieuw of stuur ons een WhatsApp.',
    waCall: 'Hallo, ik wil graag een gratis kennismakingsgesprek met ChocoRoute boeken.',
    waText: 'Hallo, ik wil mijn chocolade naar Europa exporteren met ChocoRoute.',
  },
  footer: { tagline: 'De directe brug tussen Ecuador en Europa voor ambachtelijke chocolade.', rights: 'Alle rechten voorbehouden.', by: 'Ontworpen door' },
};

const de = {
  nav: { home: 'Start', services: 'Leistungen', pricing: 'Preise', contact: 'Kontakt', cta: 'Kostenloses Gespräch' },
  home: {
    eyebrow: 'Export Consultants & Trade Facilitators',
    title: 'Ihre ecuadorianische Schokolade in Europas Regalen.',
    subtitle: 'ChocoRoute ist die direkte Brücke zwischen Ecuador und der Europäischen Union. Unser Team macht Ihr Produkt EU-konform und stellt es Einkäufern in Europa persönlich vor.',
    cta1: 'Kostenloses Gespräch buchen', cta2: 'Leistungen ansehen',
    uspEyebrow: 'Unser besonderer Vorteil',
    uspTitle: 'Ihre Muster reisen mit uns, nicht per Post.',
    uspText: 'Wir sind in Ecuador ansässig und unser Team reist alle vier Monate nach Europa. Ihre Produktmuster nehmen wir persönlich und gut verpackt mit. Kein Risiko von Transportschäden oder Qualitätsverlust. Europäische Einkäufer können Ihre Schokolade direkt sehen, fühlen und probieren.',
    usp: [
      { t: 'Alle 4 Monate in Europa', d: 'Regelmäßige Besuche bei Einkäufern, Importeuren und Feinkostläden.' },
      { t: 'Muster in perfektem Zustand', d: 'Persönlicher, klimagerechter Transport: Die Schokolade kommt an, wie sie Ihre Manufaktur verlassen hat.' },
      { t: 'Direkte Verkostung', d: 'Einkäufer probieren das Produkt persönlich – das schafft Vertrauen und Bestellungen.' },
    ],
    stepsTitle: 'So arbeiten wir zusammen',
    steps: [
      { t: 'EU-proof Dossier', d: 'Wir prüfen Etiketten, Zutaten und Verpackung nach EU-Vorschriften.' },
      { t: 'Muster nach Europa', d: 'Wir bringen Ihre Muster mit und präsentieren sie ausgewählten Einkäufern.' },
      { t: 'Aufträge & Betreuung', d: 'Wir begleiten die ersten Lieferungen und bleiben Ihr Ansprechpartner in Europa.' },
    ],
    closingTitle: 'Bereit für den Schritt nach Europa?',
    closingText: 'Sprechen wir 20 Minuten unverbindlich über Ihr Produkt und seine Chancen.',
  },
  services: {
    eyebrow: 'Leistungen', title: 'Ihre Schokolade 100 % „EU-proof“',
    intro: 'Wir helfen Ihnen, alle europäischen Anforderungen über drei Säulen zu erfüllen.',
    pillars: [
      { badge: 'Pflicht', t: 'Europäische Produktkonformität', items: [
        { t: 'Kennzeichnung & Allergene (EU 1169/2011)', d: 'Übersetzung und Prüfung von Zutatenlisten und Nährwerttabellen (Französisch, Niederländisch oder Deutsch), inklusive der vorgeschriebenen Hervorhebung von Allergenen.' },
        { t: 'EU-Kakao- und Schokoladenrichtlinie', d: 'Prüfung, ob Ihre Schokoladenprodukte den strengen europäischen Definitionen für Kakao- und Fettgehalt entsprechen.' },
        { t: 'Cadmium & Entwaldung (EUDR)', d: 'Wir prüfen die EU-Cadmiumgrenzwerte und bereiten die Rückverfolgbarkeits- und Geodaten vor, die die Entwaldungsverordnung verlangt.' },
      ] },
      { badge: 'B2B-Anforderung', t: 'Lebensmittelsicherheit auf Betriebsebene', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Begleitung und Vorbereitung international anerkannter Zertifikate, die europäische Supermärkte und große Importeure verlangen.' },
      ] },
      { badge: 'Marketingwert', t: 'Handelssiegel', items: [
        { t: 'EU-Bio-Logo (Euro-Blatt)', d: 'Begleitung des Verfahrens: 95 % der landwirtschaftlichen Zutaten müssen biozertifiziert sein.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Begleitung zu Siegeln, die den Wert Ihrer Marke in Europa steigern.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Preise', title: 'Ein faires und transparentes Hybridmodell',
    intro: 'Basierend auf gemeinsamem Wachstum und geringem Risiko für Kleinstunternehmer.',
    setup: { t: 'EU-Compliance & Dossier-Start', tag: 'Einmalig', price: '250 – 500 USD', d: 'Je nach Unternehmensgröße. Umfasst die vollständige EU-Konformität von Dossier, Zutaten und Verpackung.' },
    samples: { t: 'Muster-Service', tag: 'Pro Reise', price: '50 – 100 USD', d: 'Pro Charge. Umfasst Handling, persönlichen Transport und die Präsentation der Muster bei potenziellen Käufern in Europa.' },
    commission: { t: 'Erfolgsprovision', tag: 'Laufende Handelsvertretung', d: 'Eine Provision auf Aufträge aus unserem europäischen Netzwerk. Wir bleiben Ihr aktiver Ansprechpartner, Problemlöser und Qualitätswächter in Europa. Um Wachstum zu belohnen, sinkt der Satz pro Kundenbeziehung:' },
    years: [
      { y: 'Jahr 1', p: '10 %', d: 'Intensive Startphase: Abstimmung der ersten Lieferungen und intensive Kundenbetreuung.' },
      { y: 'Jahr 2', p: '7 %', d: 'Die Logistik läuft; der Fokus liegt auf Beziehungspflege und Sortimentserweiterung.' },
      { y: 'Ab Jahr 3', p: '5 %', d: 'Unsere dauerhafte Rolle als Ihr lokaler Ansprechpartner und Vertreter in Europa.' },
    ],
    cta: 'Angebot anfordern',
  },
  contact: {
    eyebrow: 'Kontakt', title: 'Sprechen wir über Ihre Schokolade',
    intro: 'Schreiben Sie uns, kontaktieren Sie uns per WhatsApp oder buchen Sie ein kostenloses Kennenlerngespräch.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Nachricht senden', bookTitle: 'Kostenloses Kennenlerngespräch',
    bookIntro: 'Wählen Sie Ihren Wunschtag und Ihre Wunschzeit (Ecuador-Zeit). Wir bestätigen den Termin per E-Mail oder WhatsApp.',
    name: 'Name', company: 'Unternehmen / Marke', email: 'E-Mail', phone: 'Telefon / WhatsApp', message: 'Nachricht',
    date: 'Wunschdatum', time: 'Wunschzeit',
    send: 'Nachricht senden', book: 'Gespräch anfragen', sending: 'Wird gesendet…',
    ok: 'Danke! Wir antworten so schnell wie möglich.', okBook: 'Danke! Wir bestätigen den Termin in Kürze.', error: 'Senden fehlgeschlagen. Bitte erneut versuchen oder uns per WhatsApp schreiben.',
    waCall: 'Hallo, ich möchte gerne ein kostenloses Kennenlerngespräch mit ChocoRoute buchen.',
    waText: 'Hallo, ich möchte meine Schokolade mit ChocoRoute nach Europa exportieren.',
  },
  footer: { tagline: 'Die direkte Brücke zwischen Ecuador und Europa für handwerkliche Schokolade.', rights: 'Alle Rechte vorbehalten.', by: 'Gestaltet von' },
};

const it = {
  nav: { home: 'Home', services: 'Servizi', pricing: 'Tariffe', contact: 'Contatti', cta: 'Chiamata gratuita' },
  home: {
    eyebrow: 'Export Consultants & Trade Facilitators',
    title: 'Il vostro cioccolato ecuadoriano, sugli scaffali europei.',
    subtitle: "ChocoRoute è il ponte diretto tra l'Ecuador e l'Unione Europea. Il nostro team rende il vostro prodotto conforme alle norme UE e lo presenta di persona agli acquirenti in Europa.",
    cta1: 'Prenota una chiamata gratuita', cta2: 'Vedi i servizi',
    uspEyebrow: 'Il nostro vantaggio unico',
    uspTitle: 'I vostri campioni viaggiano con noi, non per posta.',
    uspText: "Siamo presenti in Ecuador e il nostro team viaggia in Europa ogni quattro mesi. Portiamo i vostri campioni personalmente, ben condizionati. Nessun rischio di danni da trasporto o perdita di qualità. Gli acquirenti europei possono vedere, toccare e assaggiare il vostro cioccolato direttamente.",
    usp: [
      { t: 'In Europa ogni 4 mesi', d: 'Visite regolari ad acquirenti, importatori e negozi specializzati.' },
      { t: 'Campioni in perfetto stato', d: 'Trasporto personale e condizionato: il cioccolato arriva come è uscito dal vostro laboratorio.' },
      { t: 'Degustazione diretta', d: 'Gli acquirenti assaggiano il prodotto di persona, creando fiducia e ordini.' },
    ],
    stepsTitle: 'Come lavoriamo insieme',
    steps: [
      { t: 'Dossier EU-proof', d: 'Controlliamo etichette, ingredienti e confezione secondo le norme europee.' },
      { t: 'Campioni in Europa', d: 'Portiamo e presentiamo i vostri campioni ad acquirenti selezionati.' },
      { t: 'Ordini e assistenza', d: 'Seguiamo le prime consegne e restiamo il vostro contatto in Europa.' },
    ],
    closingTitle: "Pronti a fare il passo verso l'Europa?",
    closingText: 'Parliamo 20 minuti, senza impegno, del vostro prodotto e delle sue possibilità.',
  },
  services: {
    eyebrow: 'Servizi', title: 'Il vostro cioccolato 100% "EU-proof"',
    intro: 'Vi aiutiamo a soddisfare tutti i requisiti europei attraverso tre pilastri.',
    pillars: [
      { badge: 'Obbligatorio', t: 'Conformità europea del prodotto', items: [
        { t: 'Etichettatura e allergeni (UE 1169/2011)', d: 'Traduzione e controllo di liste ingredienti e tabelle nutrizionali (francese, olandese o tedesco), inclusa l’evidenziazione obbligatoria degli allergeni.' },
        { t: 'Direttiva europea sul cioccolato', d: 'Verifica che i vostri prodotti di cioccolato rispettino le rigide definizioni europee sul contenuto di cacao e grassi.' },
        { t: 'Cadmio e deforestazione (EUDR)', d: 'Controlliamo i limiti europei di cadmio e prepariamo i dati di tracciabilità e geolocalizzazione richiesti dal regolamento sulla deforestazione.' },
      ] },
      { badge: 'Requisito B2B', t: 'Sicurezza alimentare a livello di stabilimento', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Accompagnamento e preparazione per certificazioni internazionali richieste da supermercati e grandi importatori europei.' },
      ] },
      { badge: 'Valore di marketing', t: 'Marchi commerciali', items: [
        { t: 'Logo Biologico UE (Euro-foglia)', d: 'Accompagnamento del percorso: il 95% degli ingredienti agricoli deve essere certificato biologico.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Orientamento verso marchi che aumentano il valore del vostro brand in Europa.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tariffe', title: 'Un modello ibrido, equo e trasparente',
    intro: 'Basato sulla crescita reciproca e sulla riduzione del rischio per il micro-imprenditore.',
    setup: { t: 'Conformità UE e dossier', tag: 'Una tantum', price: '$250 – $500 USD', d: "In base alla dimensione dell'azienda. Copre la conformità completa di dossier, ingredienti e confezione." },
    samples: { t: 'Servizio campioni', tag: 'Per viaggio', price: '$50 – $100 USD', d: 'Per lotto. Copre la gestione, il trasporto personale e la presentazione dei campioni agli acquirenti in Europa.' },
    commission: { t: 'Commissione di successo', tag: 'Agenzia commerciale continuativa', d: 'Una commissione sugli ordini che arrivano tramite la nostra rete europea. Restiamo il vostro contatto attivo, risolutore di problemi e garante della qualità in Europa. Per premiare la crescita, la tariffa diminuisce per ogni cliente:' },
    years: [
      { y: 'Anno 1', p: '10%', d: 'Fase di avvio intensiva: coordinamento delle prime consegne e gestione intensiva dei clienti.' },
      { y: 'Anno 2', p: '7%', d: "La logistica è rodata; l'attenzione passa alla relazione e all'ampliamento dell'assortimento." },
      { y: "Dall'anno 3", p: '5%', d: 'Il nostro ruolo permanente di contatto e rappresentante locale in Europa.' },
    ],
    cta: 'Richiedi una proposta',
  },
  contact: {
    eyebrow: 'Contatti', title: 'Parliamo del vostro cioccolato',
    intro: 'Scriveteci, contattateci su WhatsApp o prenotate una chiamata di presentazione gratuita.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Invia un messaggio', bookTitle: 'Chiamata di presentazione gratuita',
    bookIntro: "Scegliete il giorno e l'ora preferiti (ora dell'Ecuador). Vi confermeremo l'appuntamento via e-mail o WhatsApp.",
    name: 'Nome', company: 'Azienda / marchio', email: 'E-mail', phone: 'Telefono / WhatsApp', message: 'Messaggio',
    date: 'Data preferita', time: 'Ora preferita',
    send: 'Invia messaggio', book: 'Richiedi chiamata', sending: 'Invio…',
    ok: 'Grazie! Risponderemo il prima possibile.', okBook: "Grazie! Vi confermeremo l'appuntamento a breve.", error: 'Invio non riuscito. Riprovate o scriveteci su WhatsApp.',
    waCall: 'Ciao, vorrei prenotare una chiamata di presentazione gratuita con ChocoRoute.',
    waText: "Ciao, sono interessato a esportare il mio cioccolato in Europa con ChocoRoute.",
  },
  footer: { tagline: "Il ponte diretto tra l'Ecuador e l'Europa per il cioccolato artigianale.", rights: 'Tutti i diritti riservati.', by: 'Progettato da' },
};

export const T = { es, en, fr, nl, de, it };
