export const LANGS = [
  { code: 'es', label: 'ES' }, { code: 'en', label: 'EN' }, { code: 'fr', label: 'FR' },
  { code: 'nl', label: 'NL' }, { code: 'de', label: 'DE' }, { code: 'it', label: 'IT' },
];

export const CONTACT = {
  whatsappEc: '593989013622', whatsappEcLabel: '+593 98 901 3622',
  whatsappEu: '32494516064', whatsappEuLabel: '+32 494 51 60 64',
  email: 'fworks@mail.be',
};

const es = {
  nav: { home: 'Inicio', services: 'Servicios', pricing: 'Tarifas', contact: 'Contacto', cta: 'Llamada gratuita' },
  home: {
    eyebrow: 'Export Consultant & Trade Facilitator',
    title: 'Su chocolate ecuatoriano, en las tiendas de Europa.',
    subtitle: 'Soy el puente directo entre Ecuador y la Unión Europea. Preparo su producto para cumplir las normas europeas y lo presento personalmente a compradores en Europa.',
    cta1: 'Reservar llamada gratuita', cta2: 'Ver servicios',
    uspEyebrow: 'Mi ventaja única',
    uspTitle: 'Sus muestras viajan conmigo, no por correo.',
    uspText: 'Vivo en Ecuador y vuelo a Europa cada 4 meses. Llevo sus muestras personalmente en mi maleta, bien acondicionadas. Sin riesgo de daños en el transporte ni pérdida de calidad. Los compradores europeos pueden ver, tocar y probar su chocolate directamente.',
    usp: [
      { t: 'Cada 4 meses en Europa', d: 'Visitas regulares a compradores, importadores y tiendas especializadas.' },
      { t: 'Muestras en perfecto estado', d: 'Transporte personal y acondicionado: el chocolate llega como salió de su fábrica.' },
      { t: 'Prueba directa', d: 'Los compradores prueban el producto en persona, lo que genera confianza y pedidos.' },
    ],
    stepsTitle: 'Cómo trabajamos juntos',
    steps: [
      { t: 'Dossier EU-proof', d: 'Revisamos etiquetas, ingredientes y empaque según las normas europeas.' },
      { t: 'Muestras a Europa', d: 'Llevo y presento sus muestras a compradores seleccionados.' },
      { t: 'Pedidos y seguimiento', d: 'Acompaño las primeras entregas y sigo siendo su contacto en Europa.' },
    ],
    closingTitle: '¿Listo para dar el paso a Europa?',
    closingText: 'Hablemos 20 minutos, sin compromiso, sobre su producto y sus posibilidades.',
  },
  services: {
    eyebrow: 'Servicios', title: 'Su chocolate 100 % "EU-proof"',
    intro: 'Le ayudo a cumplir todos los requisitos europeos a través de tres pilares.',
    pillars: [
      { badge: 'Obligatorio', t: 'Conformidad europea del producto', items: [
        { t: 'Etiquetado y alérgenos (UE 1169/2011)', d: 'Traducción y control de la lista de ingredientes y la tabla nutricional (francés, neerlandés o alemán), incluido el formato obligatorio en negrita para los alérgenos.' },
        { t: 'Directiva europea del chocolate', d: 'Verificamos que sus barras cumplan las estrictas definiciones europeas de contenido de cacao y grasas.' },
      ] },
      { badge: 'Requisito B2B', t: 'Seguridad alimentaria a nivel de fábrica', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Acompañamiento y preparación para certificaciones reconocidas internacionalmente, exigidas por los supermercados y grandes importadores europeos.' },
      ] },
      { badge: 'Valor de marketing', t: 'Sellos comerciales', items: [
        { t: 'Logo Orgánico de la UE (Euro-hoja)', d: 'Acompañamiento del proceso: el 95 % de todos los ingredientes debe tener certificación orgánica.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Orientación para obtener sellos que aumentan el valor de su marca en Europa.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tarifas', title: 'Un modelo híbrido, justo y transparente',
    intro: 'Basado en el crecimiento mutuo y en limitar el riesgo para el microempresario.',
    setup: { t: 'Cumplimiento UE y dossier', tag: 'Pago único', price: '$250 – $500 USD', d: 'Según el tamaño de la empresa. Incluye dejar el dossier, los ingredientes y el empaque totalmente "EU-proof".' },
    samples: { t: 'Servicio de muestras', tag: 'Por viaje', price: '$50 – $100 USD', d: 'Por lote. Incluye la manipulación, el transporte personal y la presentación de las muestras a compradores en Europa.' },
    commission: { t: 'Comisión de éxito', tag: 'Agencia comercial continua', d: 'Una comisión sobre los pedidos que llegan a través de mi red europea. Sigo siendo su contacto activo, solucionador de problemas y guardián de la calidad en Europa. Para premiar el crecimiento, la tarifa baja con el tiempo por cada cliente:' },
    years: [
      { y: 'Año 1', p: '10 %', d: 'Fase intensiva de arranque: coordinación de las primeras entregas y gestión intensiva de clientes.' },
      { y: 'Año 2', p: '7 %', d: 'La logística fluye; el enfoque pasa a la relación y a ampliar el surtido.' },
      { y: 'Desde el año 3', p: '5 %', d: 'Mi papel permanente como su contacto y representante local en Europa.' },
    ],
    cta: 'Pedir una propuesta',
  },
  contact: {
    eyebrow: 'Contacto', title: 'Hablemos de su chocolate',
    intro: 'Escríbame, llámeme por WhatsApp o reserve una llamada gratuita de presentación.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Enviar un mensaje', bookTitle: 'Llamada gratuita de presentación',
    bookIntro: 'Elija el día y la hora que prefiera (hora de Ecuador). Le confirmaré la cita por correo o WhatsApp.',
    name: 'Nombre', company: 'Empresa / marca', email: 'Correo electrónico', phone: 'Teléfono / WhatsApp', message: 'Mensaje',
    date: 'Fecha preferida', time: 'Hora preferida',
    send: 'Enviar mensaje', book: 'Solicitar llamada', sending: 'Enviando…',
    ok: '¡Gracias! Le responderé lo antes posible.', okBook: '¡Gracias! Le confirmaré la cita muy pronto.', error: 'No se pudo enviar. Inténtelo de nuevo o escríbame por WhatsApp.',
    waText: 'Hola, me interesa exportar mi chocolate a Europa con ChocoRoute.',
  },
  footer: { tagline: 'El puente directo entre Ecuador y Europa para el chocolate artesanal.', rights: 'Todos los derechos reservados.' },
};

const en = {
  nav: { home: 'Home', services: 'Services', pricing: 'Pricing', contact: 'Contact', cta: 'Free call' },
  home: {
    eyebrow: 'Export Consultant & Trade Facilitator',
    title: 'Your Ecuadorian chocolate, on European shelves.',
    subtitle: 'I am the direct bridge between Ecuador and the European Union. I make your product compliant with EU rules and present it in person to buyers in Europe.',
    cta1: 'Book a free call', cta2: 'View services',
    uspEyebrow: 'My unique advantage',
    uspTitle: 'Your samples travel with me, not by post.',
    uspText: 'I live in Ecuador and fly to Europe every 4 months. I carry your samples personally in my suitcase, properly conditioned. No risk of transport damage or loss of quality. European buyers can see, feel and taste your chocolate directly.',
    usp: [
      { t: 'In Europe every 4 months', d: 'Regular visits to buyers, importers and specialty shops.' },
      { t: 'Samples in perfect condition', d: 'Personal, conditioned transport: the chocolate arrives as it left your factory.' },
      { t: 'Direct tasting', d: 'Buyers taste the product in person, which builds trust and orders.' },
    ],
    stepsTitle: 'How we work together',
    steps: [
      { t: 'EU-proof dossier', d: 'We review labels, ingredients and packaging against EU rules.' },
      { t: 'Samples to Europe', d: 'I carry and present your samples to selected buyers.' },
      { t: 'Orders & follow-up', d: 'I guide the first deliveries and remain your contact in Europe.' },
    ],
    closingTitle: 'Ready to take the step to Europe?',
    closingText: "Let's talk for 20 minutes, free of obligation, about your product and its potential.",
  },
  services: {
    eyebrow: 'Services', title: 'Your chocolate 100% "EU-proof"',
    intro: 'I help you meet every European requirement through three pillars.',
    pillars: [
      { badge: 'Mandatory', t: 'European product compliance', items: [
        { t: 'Labelling & allergens (EU 1169/2011)', d: 'Translating and checking ingredient lists and nutrition tables (French, Dutch or German), including the mandatory bold formatting for allergens.' },
        { t: 'EU Chocolate Directive', d: 'Checking that your bars meet the strict European definitions for cocoa and fat content.' },
      ] },
      { badge: 'B2B requirement', t: 'Food safety at factory level', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Guidance and preparation for internationally recognised certifications, required by European supermarkets and major importers.' },
      ] },
      { badge: 'Marketing value', t: 'Commercial labels', items: [
        { t: 'EU Organic logo (Euro-leaf)', d: 'Guiding the process: 95% of all ingredients must be certified organic.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Guidance towards labels that raise the value of your brand in Europe.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Pricing', title: 'A fair and transparent hybrid model',
    intro: 'Based on mutual growth and limiting the risk for the micro-entrepreneur.',
    setup: { t: 'EU compliance & dossier setup', tag: 'One-time', price: '$250 – $500 USD', d: 'Depending on company size. Covers making your dossier, ingredients and packaging fully "EU-proof".' },
    samples: { t: 'Sample service', tag: 'Per trip', price: '$50 – $100 USD', d: 'Per batch. Covers handling, personal transport and presenting the samples to potential buyers in Europe.' },
    commission: { t: 'Success commission', tag: 'Ongoing trade agency', d: 'A performance commission on orders coming in through my European network. I remain your active contact, problem solver and quality guardian in Europe. To reward growth, the rate decreases per client relationship:' },
    years: [
      { y: 'Year 1', p: '10%', d: 'Intensive start-up phase: coordinating the first deliveries and intensive client management.' },
      { y: 'Year 2', p: '7%', d: 'Logistics run smoothly; focus shifts to relationship management and range expansion.' },
      { y: 'From year 3', p: '5%', d: 'My permanent role as your local European contact and representative.' },
    ],
    cta: 'Request a proposal',
  },
  contact: {
    eyebrow: 'Contact', title: "Let's talk about your chocolate",
    intro: 'Write to me, message me on WhatsApp or book a free introductory call.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europe',
    formTitle: 'Send a message', bookTitle: 'Free introductory call',
    bookIntro: 'Choose your preferred day and time (Ecuador time). I will confirm the appointment by email or WhatsApp.',
    name: 'Name', company: 'Company / brand', email: 'Email', phone: 'Phone / WhatsApp', message: 'Message',
    date: 'Preferred date', time: 'Preferred time',
    send: 'Send message', book: 'Request call', sending: 'Sending…',
    ok: 'Thank you! I will reply as soon as possible.', okBook: 'Thank you! I will confirm the appointment shortly.', error: 'Could not send. Please try again or message me on WhatsApp.',
    waText: "Hello, I'm interested in exporting my chocolate to Europe with ChocoRoute.",
  },
  footer: { tagline: 'The direct bridge between Ecuador and Europe for craft chocolate.', rights: 'All rights reserved.' },
};

const fr = {
  nav: { home: 'Accueil', services: 'Services', pricing: 'Tarifs', contact: 'Contact', cta: 'Appel gratuit' },
  home: {
    eyebrow: 'Export Consultant & Trade Facilitator',
    title: 'Votre chocolat équatorien, dans les rayons européens.',
    subtitle: "Je suis le pont direct entre l'Équateur et l'Union européenne. Je rends votre produit conforme aux règles européennes et je le présente en personne aux acheteurs en Europe.",
    cta1: 'Réserver un appel gratuit', cta2: 'Voir les services',
    uspEyebrow: 'Mon atout unique',
    uspTitle: 'Vos échantillons voyagent avec moi, pas par la poste.',
    uspText: "Je vis en Équateur et je vole vers l'Europe tous les 4 mois. J'emporte vos échantillons personnellement dans ma valise, bien conditionnés. Aucun risque de dommage pendant le transport ni de perte de qualité. Les acheteurs européens peuvent voir, toucher et goûter votre chocolat directement.",
    usp: [
      { t: 'En Europe tous les 4 mois', d: 'Visites régulières aux acheteurs, importateurs et épiceries fines.' },
      { t: 'Échantillons en parfait état', d: "Transport personnel et conditionné : le chocolat arrive tel qu'il a quitté votre atelier." },
      { t: 'Dégustation directe', d: 'Les acheteurs goûtent le produit en personne, ce qui crée la confiance et les commandes.' },
    ],
    stepsTitle: 'Comment nous travaillons ensemble',
    steps: [
      { t: 'Dossier EU-proof', d: 'Nous vérifions étiquettes, ingrédients et emballage selon les règles européennes.' },
      { t: 'Échantillons en Europe', d: "J'emporte et présente vos échantillons à des acheteurs sélectionnés." },
      { t: 'Commandes et suivi', d: "J'accompagne les premières livraisons et reste votre contact en Europe." },
    ],
    closingTitle: "Prêt à passer le cap de l'Europe ?",
    closingText: 'Parlons 20 minutes, sans engagement, de votre produit et de son potentiel.',
  },
  services: {
    eyebrow: 'Services', title: 'Votre chocolat 100 % « EU-proof »',
    intro: "Je vous aide à remplir toutes les exigences européennes grâce à trois piliers.",
    pillars: [
      { badge: 'Obligatoire', t: 'Conformité européenne du produit', items: [
        { t: 'Étiquetage et allergènes (UE 1169/2011)', d: 'Traduction et contrôle des listes d’ingrédients et des tableaux nutritionnels (français, néerlandais ou allemand), y compris la mise en gras obligatoire des allergènes.' },
        { t: 'Directive européenne sur le chocolat', d: 'Vérification que vos tablettes respectent les définitions européennes strictes de teneur en cacao et en matières grasses.' },
      ] },
      { badge: 'Exigence B2B', t: 'Sécurité alimentaire au niveau de l’usine', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Accompagnement et préparation aux certifications internationales exigées par les supermarchés et grands importateurs européens.' },
      ] },
      { badge: 'Valeur marketing', t: 'Labels commerciaux', items: [
        { t: 'Logo Bio de l’UE (Eurofeuille)', d: 'Accompagnement du processus : 95 % de tous les ingrédients doivent être certifiés biologiques.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Accompagnement vers des labels qui augmentent la valeur de votre marque en Europe.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tarifs', title: 'Un modèle hybride, juste et transparent',
    intro: 'Fondé sur la croissance mutuelle et la limitation des risques pour le micro-entrepreneur.',
    setup: { t: 'Conformité UE et dossier', tag: 'Unique', price: '250 – 500 USD', d: "Selon la taille de l'entreprise. Couvre la mise en conformité complète du dossier, des ingrédients et de l'emballage." },
    samples: { t: 'Service échantillons', tag: 'Par voyage', price: '50 – 100 USD', d: 'Par lot. Couvre la manutention, le transport personnel et la présentation des échantillons aux acheteurs en Europe.' },
    commission: { t: 'Commission de succès', tag: 'Agence commerciale continue', d: 'Une commission sur les commandes obtenues via mon réseau européen. Je reste votre contact actif, votre solution aux problèmes et le gardien de la qualité en Europe. Pour récompenser la croissance, le taux diminue par relation client :' },
    years: [
      { y: 'Année 1', p: '10 %', d: 'Phase de démarrage intensive : coordination des premières livraisons et gestion client intensive.' },
      { y: 'Année 2', p: '7 %', d: "La logistique est rodée ; l'accent passe à la relation et à l'élargissement de la gamme." },
      { y: "À partir de l'année 3", p: '5 %', d: 'Mon rôle permanent de contact et représentant local en Europe.' },
    ],
    cta: 'Demander une proposition',
  },
  contact: {
    eyebrow: 'Contact', title: 'Parlons de votre chocolat',
    intro: 'Écrivez-moi, contactez-moi sur WhatsApp ou réservez un appel de présentation gratuit.',
    whatsapp: 'WhatsApp', ecuador: 'Équateur', europe: 'Europe',
    formTitle: 'Envoyer un message', bookTitle: 'Appel de présentation gratuit',
    bookIntro: "Choisissez le jour et l'heure qui vous conviennent (heure de l'Équateur). Je vous confirmerai le rendez-vous par e-mail ou WhatsApp.",
    name: 'Nom', company: 'Entreprise / marque', email: 'E-mail', phone: 'Téléphone / WhatsApp', message: 'Message',
    date: 'Date souhaitée', time: 'Heure souhaitée',
    send: 'Envoyer', book: "Demander l'appel", sending: 'Envoi…',
    ok: 'Merci ! Je vous réponds au plus vite.', okBook: 'Merci ! Je vous confirme le rendez-vous très bientôt.', error: "L'envoi a échoué. Réessayez ou écrivez-moi sur WhatsApp.",
    waText: "Bonjour, je souhaite exporter mon chocolat vers l'Europe avec ChocoRoute.",
  },
  footer: { tagline: "Le pont direct entre l'Équateur et l'Europe pour le chocolat artisanal.", rights: 'Tous droits réservés.' },
};

const nl = {
  nav: { home: 'Home', services: 'Diensten', pricing: 'Tarieven', contact: 'Contact', cta: 'Gratis gesprek' },
  home: {
    eyebrow: 'Export Consultant & Trade Facilitator',
    title: 'Uw Ecuadoraanse chocolade, in de Europese winkelrekken.',
    subtitle: 'Ik ben de directe brug tussen Ecuador en de Europese Unie. Ik maak uw product EU-conform en stel het persoonlijk voor aan inkopers in Europa.',
    cta1: 'Gratis gesprek boeken', cta2: 'Bekijk diensten',
    uspEyebrow: 'Mijn unieke kracht',
    uspTitle: 'Uw monsters reizen met mij mee, niet met de post.',
    uspText: 'Ik woon in Ecuador en vlieg elke 4 maanden naar Europa. Ik neem uw productmonsters persoonlijk en geconditioneerd mee in mijn koffer. Geen risico op transportschade of kwaliteitsverlies. Europese inkopers kunnen uw chocolade direct zien, voelen en proeven.',
    usp: [
      { t: 'Elke 4 maanden in Europa', d: 'Regelmatige bezoeken aan inkopers, importeurs en speciaalzaken.' },
      { t: 'Monsters in perfecte staat', d: 'Persoonlijk en geconditioneerd vervoer: de chocolade komt aan zoals hij uw atelier verliet.' },
      { t: 'Direct proeven', d: 'Inkopers proeven het product zelf, wat vertrouwen en bestellingen oplevert.' },
    ],
    stepsTitle: 'Zo werken we samen',
    steps: [
      { t: 'EU-proof dossier', d: 'We controleren etiketten, ingrediënten en verpakking volgens de Europese regels.' },
      { t: 'Monsters naar Europa', d: 'Ik neem uw monsters mee en presenteer ze aan geselecteerde inkopers.' },
      { t: 'Orders & opvolging', d: 'Ik begeleid de eerste leveringen en blijf uw aanspreekpunt in Europa.' },
    ],
    closingTitle: 'Klaar voor de stap naar Europa?',
    closingText: 'Laten we 20 minuten vrijblijvend praten over uw product en de mogelijkheden.',
  },
  services: {
    eyebrow: 'Diensten', title: 'Uw chocolade 100% "EU-proof"',
    intro: 'Ik help u aan alle Europese eisen te voldoen via drie pijlers.',
    pillars: [
      { badge: 'Verplicht', t: 'Europese productconformiteit', items: [
        { t: 'Etikettering & allergenen (EU 1169/2011)', d: 'Vertalen en controleren van ingrediëntenlijsten en voedingswaardetabellen (Frans, Nederlands of Duits), inclusief de verplichte dikgedrukte opmaak voor allergenen.' },
        { t: 'De EU-Chocoladerichtlijn', d: 'Controleren of de repen voldoen aan de strenge Europese definities voor cacao- en vetgehaltes.' },
      ] },
      { badge: 'B2B-eis', t: 'Voedselveiligheid op fabrieksniveau', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Begeleiding en voorbereiding bij internationaal erkende certificaten die Europese supermarkten en grote importeurs verplicht eisen.' },
      ] },
      { badge: 'Marketingwaarde', t: 'Commerciële keurmerken', items: [
        { t: 'EU Biologisch logo (Euro-blaadje)', d: 'Begeleiding van het traject: 95% van alle ingrediënten moet biologisch gecertificeerd zijn.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Begeleiding naar keurmerken die de waarde van uw merk in Europa verhogen.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tarieven', title: 'Een eerlijk en transparant hybride model',
    intro: 'Gebaseerd op wederzijdse groei en het beperken van risico’s voor de micro-ondernemer.',
    setup: { t: 'EU-compliance & dossier opstart', tag: 'Eenmalig', price: '$250 – $500 USD', d: 'Afhankelijk van de bedrijfsgrootte. Dekt het volledig EU-proof maken van het dossier, de ingrediënten en de verpakking.' },
    samples: { t: 'Echantillons service', tag: 'Per reis', price: '$50 – $100 USD', d: 'Per batch. Dekt de handling en het fysiek meenemen en presenteren van de monsters aan potentiële kopers in Europa.' },
    commission: { t: 'Succescommissie', tag: 'Doorlopend handelsagentschap', d: 'Een prestatiecommissie over de orders die via mijn Europese netwerk binnenstromen. Ik blijf uw actieve aanspreekpunt, probleemoplosser en kwaliteitsbewaker in Europa. Om groei te belonen, daalt het tarief per klantrelatie:' },
    years: [
      { y: 'Jaar 1', p: '10%', d: 'Intensieve opstartfase, afstemming van de eerste leveringen en intensief klantbeheer.' },
      { y: 'Jaar 2', p: '7%', d: 'De logistiek loopt soepel, focus verschuift naar relatiebeheer en assortimentsuitbreiding.' },
      { y: 'Vanaf jaar 3', p: '5%', d: 'Mijn permanente rol als uw lokale Europese contactpersoon en vertegenwoordiger.' },
    ],
    cta: 'Vraag een voorstel aan',
  },
  contact: {
    eyebrow: 'Contact', title: 'Laten we het over uw chocolade hebben',
    intro: 'Schrijf me, stuur een WhatsApp of boek een gratis kennismakingsgesprek.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Stuur een bericht', bookTitle: 'Gratis kennismakingsgesprek',
    bookIntro: 'Kies de dag en het uur die u passen (Ecuadoraanse tijd). Ik bevestig de afspraak per e-mail of WhatsApp.',
    name: 'Naam', company: 'Bedrijf / merk', email: 'E-mail', phone: 'Telefoon / WhatsApp', message: 'Bericht',
    date: 'Gewenste datum', time: 'Gewenst uur',
    send: 'Bericht versturen', book: 'Gesprek aanvragen', sending: 'Versturen…',
    ok: 'Bedankt! Ik antwoord zo snel mogelijk.', okBook: 'Bedankt! Ik bevestig de afspraak zeer binnenkort.', error: 'Versturen mislukt. Probeer opnieuw of stuur me een WhatsApp.',
    waText: 'Hallo, ik wil mijn chocolade naar Europa exporteren met ChocoRoute.',
  },
  footer: { tagline: 'De directe brug tussen Ecuador en Europa voor ambachtelijke chocolade.', rights: 'Alle rechten voorbehouden.' },
};

const de = {
  nav: { home: 'Start', services: 'Leistungen', pricing: 'Preise', contact: 'Kontakt', cta: 'Kostenloses Gespräch' },
  home: {
    eyebrow: 'Export Consultant & Trade Facilitator',
    title: 'Ihre ecuadorianische Schokolade in Europas Regalen.',
    subtitle: 'Ich bin die direkte Brücke zwischen Ecuador und der Europäischen Union. Ich mache Ihr Produkt EU-konform und stelle es Einkäufern in Europa persönlich vor.',
    cta1: 'Kostenloses Gespräch buchen', cta2: 'Leistungen ansehen',
    uspEyebrow: 'Mein besonderer Vorteil',
    uspTitle: 'Ihre Muster reisen mit mir, nicht per Post.',
    uspText: 'Ich lebe in Ecuador und fliege alle 4 Monate nach Europa. Ihre Produktmuster nehme ich persönlich und gut verpackt im Koffer mit. Kein Risiko von Transportschäden oder Qualitätsverlust. Europäische Einkäufer können Ihre Schokolade direkt sehen, fühlen und probieren.',
    usp: [
      { t: 'Alle 4 Monate in Europa', d: 'Regelmäßige Besuche bei Einkäufern, Importeuren und Feinkostläden.' },
      { t: 'Muster in perfektem Zustand', d: 'Persönlicher, klimagerechter Transport: Die Schokolade kommt an, wie sie Ihre Manufaktur verlassen hat.' },
      { t: 'Direkte Verkostung', d: 'Einkäufer probieren das Produkt persönlich – das schafft Vertrauen und Bestellungen.' },
    ],
    stepsTitle: 'So arbeiten wir zusammen',
    steps: [
      { t: 'EU-proof Dossier', d: 'Wir prüfen Etiketten, Zutaten und Verpackung nach EU-Vorschriften.' },
      { t: 'Muster nach Europa', d: 'Ich bringe Ihre Muster mit und präsentiere sie ausgewählten Einkäufern.' },
      { t: 'Aufträge & Betreuung', d: 'Ich begleite die ersten Lieferungen und bleibe Ihr Ansprechpartner in Europa.' },
    ],
    closingTitle: 'Bereit für den Schritt nach Europa?',
    closingText: 'Sprechen wir 20 Minuten unverbindlich über Ihr Produkt und seine Chancen.',
  },
  services: {
    eyebrow: 'Leistungen', title: 'Ihre Schokolade 100 % „EU-proof“',
    intro: 'Ich helfe Ihnen, alle europäischen Anforderungen über drei Säulen zu erfüllen.',
    pillars: [
      { badge: 'Pflicht', t: 'Europäische Produktkonformität', items: [
        { t: 'Kennzeichnung & Allergene (EU 1169/2011)', d: 'Übersetzung und Prüfung von Zutatenlisten und Nährwerttabellen (Französisch, Niederländisch oder Deutsch), inklusive der vorgeschriebenen Fettschrift für Allergene.' },
        { t: 'EU-Kakao- und Schokoladenrichtlinie', d: 'Prüfung, ob Ihre Tafeln den strengen europäischen Definitionen für Kakao- und Fettgehalt entsprechen.' },
      ] },
      { badge: 'B2B-Anforderung', t: 'Lebensmittelsicherheit auf Betriebsebene', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Begleitung und Vorbereitung international anerkannter Zertifikate, die europäische Supermärkte und große Importeure verlangen.' },
      ] },
      { badge: 'Marketingwert', t: 'Handelssiegel', items: [
        { t: 'EU-Bio-Logo (Euro-Blatt)', d: 'Begleitung des Verfahrens: 95 % aller Zutaten müssen biozertifiziert sein.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Begleitung zu Siegeln, die den Wert Ihrer Marke in Europa steigern.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Preise', title: 'Ein faires und transparentes Hybridmodell',
    intro: 'Basierend auf gemeinsamem Wachstum und geringem Risiko für Kleinstunternehmer.',
    setup: { t: 'EU-Compliance & Dossier-Start', tag: 'Einmalig', price: '250 – 500 USD', d: 'Je nach Unternehmensgröße. Umfasst die vollständige EU-Konformität von Dossier, Zutaten und Verpackung.' },
    samples: { t: 'Muster-Service', tag: 'Pro Reise', price: '50 – 100 USD', d: 'Pro Charge. Umfasst Handling, persönlichen Transport und die Präsentation der Muster bei potenziellen Käufern in Europa.' },
    commission: { t: 'Erfolgsprovision', tag: 'Laufende Handelsvertretung', d: 'Eine Provision auf Aufträge aus meinem europäischen Netzwerk. Ich bleibe Ihr aktiver Ansprechpartner, Problemlöser und Qualitätswächter in Europa. Um Wachstum zu belohnen, sinkt der Satz pro Kundenbeziehung:' },
    years: [
      { y: 'Jahr 1', p: '10 %', d: 'Intensive Startphase: Abstimmung der ersten Lieferungen und intensive Kundenbetreuung.' },
      { y: 'Jahr 2', p: '7 %', d: 'Die Logistik läuft; der Fokus liegt auf Beziehungspflege und Sortimentserweiterung.' },
      { y: 'Ab Jahr 3', p: '5 %', d: 'Meine dauerhafte Rolle als Ihr lokaler Ansprechpartner und Vertreter in Europa.' },
    ],
    cta: 'Angebot anfordern',
  },
  contact: {
    eyebrow: 'Kontakt', title: 'Sprechen wir über Ihre Schokolade',
    intro: 'Schreiben Sie mir, kontaktieren Sie mich per WhatsApp oder buchen Sie ein kostenloses Kennenlerngespräch.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Nachricht senden', bookTitle: 'Kostenloses Kennenlerngespräch',
    bookIntro: 'Wählen Sie Ihren Wunschtag und Ihre Wunschzeit (Ecuador-Zeit). Ich bestätige den Termin per E-Mail oder WhatsApp.',
    name: 'Name', company: 'Unternehmen / Marke', email: 'E-Mail', phone: 'Telefon / WhatsApp', message: 'Nachricht',
    date: 'Wunschdatum', time: 'Wunschzeit',
    send: 'Nachricht senden', book: 'Gespräch anfragen', sending: 'Wird gesendet…',
    ok: 'Danke! Ich antworte so schnell wie möglich.', okBook: 'Danke! Ich bestätige den Termin in Kürze.', error: 'Senden fehlgeschlagen. Bitte erneut versuchen oder per WhatsApp schreiben.',
    waText: 'Hallo, ich möchte meine Schokolade mit ChocoRoute nach Europa exportieren.',
  },
  footer: { tagline: 'Die direkte Brücke zwischen Ecuador und Europa für handwerkliche Schokolade.', rights: 'Alle Rechte vorbehalten.' },
};

const it = {
  nav: { home: 'Home', services: 'Servizi', pricing: 'Tariffe', contact: 'Contatti', cta: 'Chiamata gratuita' },
  home: {
    eyebrow: 'Export Consultant & Trade Facilitator',
    title: 'Il vostro cioccolato ecuadoriano, sugli scaffali europei.',
    subtitle: "Sono il ponte diretto tra l'Ecuador e l'Unione Europea. Rendo il vostro prodotto conforme alle norme UE e lo presento di persona agli acquirenti in Europa.",
    cta1: 'Prenota una chiamata gratuita', cta2: 'Vedi i servizi',
    uspEyebrow: 'Il mio vantaggio unico',
    uspTitle: 'I vostri campioni viaggiano con me, non per posta.',
    uspText: "Vivo in Ecuador e volo in Europa ogni 4 mesi. Porto i vostri campioni personalmente nella mia valigia, ben condizionati. Nessun rischio di danni da trasporto o perdita di qualità. Gli acquirenti europei possono vedere, toccare e assaggiare il vostro cioccolato direttamente.",
    usp: [
      { t: 'In Europa ogni 4 mesi', d: 'Visite regolari ad acquirenti, importatori e negozi specializzati.' },
      { t: 'Campioni in perfetto stato', d: 'Trasporto personale e condizionato: il cioccolato arriva come è uscito dal vostro laboratorio.' },
      { t: 'Degustazione diretta', d: 'Gli acquirenti assaggiano il prodotto di persona, creando fiducia e ordini.' },
    ],
    stepsTitle: 'Come lavoriamo insieme',
    steps: [
      { t: 'Dossier EU-proof', d: 'Controlliamo etichette, ingredienti e confezione secondo le norme europee.' },
      { t: 'Campioni in Europa', d: 'Porto e presento i vostri campioni ad acquirenti selezionati.' },
      { t: 'Ordini e assistenza', d: 'Seguo le prime consegne e resto il vostro contatto in Europa.' },
    ],
    closingTitle: "Pronti a fare il passo verso l'Europa?",
    closingText: 'Parliamo 20 minuti, senza impegno, del vostro prodotto e delle sue possibilità.',
  },
  services: {
    eyebrow: 'Servizi', title: 'Il vostro cioccolato 100% "EU-proof"',
    intro: 'Vi aiuto a soddisfare tutti i requisiti europei attraverso tre pilastri.',
    pillars: [
      { badge: 'Obbligatorio', t: 'Conformità europea del prodotto', items: [
        { t: 'Etichettatura e allergeni (UE 1169/2011)', d: 'Traduzione e controllo di liste ingredienti e tabelle nutrizionali (francese, olandese o tedesco), incluso il grassetto obbligatorio per gli allergeni.' },
        { t: 'Direttiva europea sul cioccolato', d: 'Verifica che le vostre tavolette rispettino le rigide definizioni europee sul contenuto di cacao e grassi.' },
      ] },
      { badge: 'Requisito B2B', t: 'Sicurezza alimentare a livello di stabilimento', items: [
        { t: 'FSSC 22000 · IFS Food · BRCGS', d: 'Accompagnamento e preparazione per certificazioni internazionali richieste da supermercati e grandi importatori europei.' },
      ] },
      { badge: 'Valore di marketing', t: 'Marchi commerciali', items: [
        { t: 'Logo Biologico UE (Euro-foglia)', d: 'Accompagnamento del percorso: il 95% di tutti gli ingredienti deve essere certificato biologico.' },
        { t: 'Fairtrade · Rainforest Alliance', d: 'Orientamento verso marchi che aumentano il valore del vostro brand in Europa.' },
      ] },
    ],
  },
  pricing: {
    eyebrow: 'Tariffe', title: 'Un modello ibrido, equo e trasparente',
    intro: 'Basato sulla crescita reciproca e sulla riduzione del rischio per il micro-imprenditore.',
    setup: { t: 'Conformità UE e dossier', tag: 'Una tantum', price: '$250 – $500 USD', d: "In base alla dimensione dell'azienda. Copre la conformità completa di dossier, ingredienti e confezione." },
    samples: { t: 'Servizio campioni', tag: 'Per viaggio', price: '$50 – $100 USD', d: 'Per lotto. Copre la gestione, il trasporto personale e la presentazione dei campioni agli acquirenti in Europa.' },
    commission: { t: 'Commissione di successo', tag: 'Agenzia commerciale continuativa', d: 'Una commissione sugli ordini che arrivano tramite la mia rete europea. Resto il vostro contatto attivo, risolutore di problemi e garante della qualità in Europa. Per premiare la crescita, la tariffa diminuisce per ogni cliente:' },
    years: [
      { y: 'Anno 1', p: '10%', d: 'Fase di avvio intensiva: coordinamento delle prime consegne e gestione intensiva dei clienti.' },
      { y: 'Anno 2', p: '7%', d: "La logistica è rodata; l'attenzione passa alla relazione e all'ampliamento dell'assortimento." },
      { y: "Dall'anno 3", p: '5%', d: 'Il mio ruolo permanente di contatto e rappresentante locale in Europa.' },
    ],
    cta: 'Richiedi una proposta',
  },
  contact: {
    eyebrow: 'Contatti', title: 'Parliamo del vostro cioccolato',
    intro: 'Scrivetemi, contattatemi su WhatsApp o prenotate una chiamata di presentazione gratuita.',
    whatsapp: 'WhatsApp', ecuador: 'Ecuador', europe: 'Europa',
    formTitle: 'Invia un messaggio', bookTitle: 'Chiamata di presentazione gratuita',
    bookIntro: "Scegliete il giorno e l'ora preferiti (ora dell'Ecuador). Confermerò l'appuntamento via e-mail o WhatsApp.",
    name: 'Nome', company: 'Azienda / marchio', email: 'E-mail', phone: 'Telefono / WhatsApp', message: 'Messaggio',
    date: 'Data preferita', time: 'Ora preferita',
    send: 'Invia messaggio', book: 'Richiedi chiamata', sending: 'Invio…',
    ok: 'Grazie! Risponderò il prima possibile.', okBook: "Grazie! Confermerò l'appuntamento a breve.", error: 'Invio non riuscito. Riprovate o scrivetemi su WhatsApp.',
    waText: "Ciao, sono interessato a esportare il mio cioccolato in Europa con ChocoRoute.",
  },
  footer: { tagline: "Il ponte diretto tra l'Ecuador e l'Europa per il cioccolato artigianale.", rights: 'Tutti i diritti riservati.' },
};

export const T = { es, en, fr, nl, de, it };
