// Export check + client stories texts
const OPTS = { es: ['Sí', 'En parte', 'No'], en: ['Yes', 'Partly', 'No'], fr: ['Oui', 'En partie', 'Non'], nl: ['Ja', 'Gedeeltelijk', 'Nee'], de: ['Ja', 'Teilweise', 'Nein'], it: ['Sì', 'In parte', 'No'] };

export const HOME2 = {
  es: {
    products: { eyebrow: 'Todos sus productos de chocolate', title: 'De la barra al bombón: llevamos toda su gama a Europa', intro: 'No solo trabajamos con barras. Acompañamos todos los productos finales de chocolate hechos en Ecuador.', items: ['Barras y tabletas', 'Bombones (en Bélgica: pralinés)', 'Trufas', 'Chocolate para untar', 'Chocolate para beber', 'Grageas y frutas cubiertas', 'Chocolate para repostería', 'Cajas de regalo'] },
    check: { shorts: ['Etiqueta', 'Cadmio', 'Geolocalización (EUDR)', 'Seguridad alimentaria', 'Volumen'], sendTitle: 'Envíenos su resultado', namePh: 'Nombre / empresa (opcional)', sendBtn: 'Enviar mi resultado por WhatsApp', msgIntro: 'Hola ChocoRoute, este es mi resultado del Exportcheck:', msgFrom: 'De', share: 'Compartir esta check por WhatsApp', shareText: '¿Qué tan listo está su chocolate para Europa? Haga gratis el Exportcheck de ChocoRoute:', discover: 'Descubra ChocoRoute', eyebrow: 'Exportcheck gratuito', title: '¿Qué tan listo está su chocolate para Europa?', intro: 'Responda 5 preguntas y vea su resultado al instante. No guardamos ningún dato.', opts: OPTS.es, step: 'Pregunta', of: 'de', back: 'Anterior', restart: 'Volver a empezar', score: 'Su puntuación', tipsTitle: 'Sus próximos pasos', cta: 'Reservar llamada gratuita',
      qs: [
        { q: '¿Su etiqueta tiene ingredientes, alérgenos destacados y tabla nutricional en un idioma europeo?', tip: 'Adaptamos su etiqueta al Reglamento (UE) 1169/2011 y la traducimos al idioma del país de venta.' },
        { q: '¿Conoce el contenido de cadmio de su chocolate (análisis de laboratorio)?', tip: 'Un análisis de cadmio muestra si cumple los límites europeos según su porcentaje de cacao.' },
        { q: '¿Puede mostrar la ubicación GPS de las fincas de donde viene su cacao?', tip: 'El reglamento EUDR exige la geolocalización de cada parcela. Le ayudamos a reunir estos datos.' },
        { q: '¿Su planta tiene un certificado de seguridad alimentaria (BPM, ARCSA, HACCP o similar)?', tip: 'Los compradores europeos piden pruebas de seguridad alimentaria. Le guiamos hacia el certificado adecuado.' },
        { q: '¿Puede producir un volumen estable y enviar un primer pedido en dos meses?', tip: 'Planificamos juntos capacidad, empaque y logística para que su primer pedido salga sin estrés.' },
      ],
      levels: {
        high: { t: '¡Su chocolate está casi listo para Europa!', d: 'Tiene una base sólida. Con unos ajustes finales podemos llevar sus muestras en nuestro próximo viaje.' },
        mid: { t: 'Va por buen camino', d: 'Ya tiene varios puntos en orden. Faltan algunos pasos importantes que resolvemos juntos en pocas semanas.' },
        low: { t: 'Un buen punto de partida', d: 'Todavía hay trabajo por hacer, y es exactamente para eso que existimos. Le guiamos paso a paso.' },
      } },
    stories: { eyebrow: 'Historias de clientes', title: 'Chocolateros que ya dieron el paso', example: 'Ejemplo', note: 'Ejemplos ilustrativos de cómo se desarrolla una colaboración.',
      items: [
        { name: 'María', company: 'Cacao de la Sierra', city: 'Quito', text: 'Nuestra etiqueta no cumplía las normas europeas. ChocoRoute la corrigió, llevó nuestras muestras a Bélgica y hoy vendemos en dos tiendas especializadas.' },
        { name: 'Andrés', company: 'Arriba Nacional Bars', city: 'Guayaquil', text: 'El análisis de cadmio nos preocupaba. Ajustamos la receta con su ayuda y nuestra primera paleta salió hacia los Países Bajos.' },
        { name: 'Lucía', company: 'Chocolates Manabí', city: 'Portoviejo', text: 'Somos una microempresa familiar. Gracias a la comisión decreciente pudimos empezar sin un gran riesgo.' },
      ] },
  },
  en: {
    products: { eyebrow: 'All your chocolate products', title: 'From bar to bonbon: we bring your whole range to Europe', intro: 'We do not only work with bars. We guide every finished chocolate product made in Ecuador.', items: ['Bars and tablets', 'Bonbons (called pralines in Belgium)', 'Truffles', 'Chocolate spreads', 'Drinking chocolate', 'Dragées and coated fruit', 'Baking chocolate', 'Gift boxes'] },
    check: { shorts: ['Label', 'Cadmium', 'Geolocation (EUDR)', 'Food safety', 'Volume'], sendTitle: 'Send us your result', namePh: 'Name / company (optional)', sendBtn: 'Send my result via WhatsApp', msgIntro: 'Hello ChocoRoute, here is my Exportcheck result:', msgFrom: 'From', share: 'Share this check via WhatsApp', shareText: "How ready is your chocolate for Europe? Take ChocoRoute's free export check:", discover: 'Discover ChocoRoute', eyebrow: 'Free export check', title: 'How ready is your chocolate for Europe?', intro: 'Answer 5 questions and see your result instantly. We do not store any data.', opts: OPTS.en, step: 'Question', of: 'of', back: 'Previous', restart: 'Start again', score: 'Your score', tipsTitle: 'Your next steps', cta: 'Book a free call',
      qs: [
        { q: 'Does your label show ingredients, emphasised allergens and a nutrition table in a European language?', tip: 'We adapt your label to Regulation (EU) 1169/2011 and translate it into the language of the country of sale.' },
        { q: 'Do you know the cadmium content of your chocolate (lab analysis)?', tip: 'A cadmium analysis shows whether you meet the EU limits for your cocoa percentage.' },
        { q: 'Can you show the GPS location of the farms your cocoa comes from?', tip: 'The EUDR requires the geolocation of every plot. We help you collect this data.' },
        { q: 'Does your plant have a food safety certificate (GMP, ARCSA, HACCP or similar)?', tip: 'European buyers ask for proof of food safety. We guide you to the right certificate.' },
        { q: 'Can you produce a steady volume and ship a first order within two months?', tip: 'Together we plan capacity, packaging and logistics so your first order leaves without stress.' },
      ],
      levels: {
        high: { t: 'Your chocolate is almost ready for Europe!', d: 'You have a solid base. With a few final adjustments we can take your samples on our next trip.' },
        mid: { t: 'You are on the right track', d: 'Several points are already in order. A few important steps remain, which we solve together in a few weeks.' },
        low: { t: 'A good starting point', d: 'There is still work to do, and that is exactly why we exist. We guide you step by step.' },
      } },
    stories: { eyebrow: 'Client stories', title: 'Chocolate makers who already took the step', example: 'Example', note: 'Illustrative examples of how a collaboration unfolds.',
      items: [
        { name: 'María', company: 'Cacao de la Sierra', city: 'Quito', text: 'Our label did not meet European rules. ChocoRoute corrected it, took our samples to Belgium and today we sell in two specialty shops.' },
        { name: 'Andrés', company: 'Arriba Nacional Bars', city: 'Guayaquil', text: 'The cadmium analysis worried us. We adjusted the recipe with their help and our first pallet left for the Netherlands.' },
        { name: 'Lucía', company: 'Chocolates Manabí', city: 'Portoviejo', text: 'We are a small family business. Thanks to the decreasing commission we could start without a big risk.' },
      ] },
  },
  fr: {
    products: { eyebrow: 'Tous vos produits chocolatés', title: 'De la tablette à la praline : nous portons toute votre gamme en Europe', intro: 'Nous ne travaillons pas seulement avec des tablettes. Nous accompagnons tous les produits finis en chocolat fabriqués en Équateur.', items: ['Tablettes', 'Bonbons au chocolat (pralines en Belgique)', 'Truffes', 'Pâtes à tartiner', 'Chocolat chaud', 'Dragées et fruits enrobés', 'Chocolat de couverture', 'Coffrets cadeaux'] },
    check: { shorts: ['Étiquette', 'Cadmium', 'Géolocalisation (RDUE)', 'Sécurité alimentaire', 'Volume'], sendTitle: 'Envoyez-nous votre résultat', namePh: 'Nom / entreprise (facultatif)', sendBtn: 'Envoyer mon résultat par WhatsApp', msgIntro: "Bonjour ChocoRoute, voici mon résultat de l'Exportcheck :", msgFrom: 'De', share: 'Partager ce check via WhatsApp', shareText: "Votre chocolat est-il prêt pour l'Europe ? Faites gratuitement l'Exportcheck de ChocoRoute :", discover: 'Découvrir ChocoRoute', eyebrow: 'Exportcheck gratuit', title: "Votre chocolat est-il prêt pour l'Europe ?", intro: 'Répondez à 5 questions et voyez votre résultat immédiatement. Nous ne conservons aucune donnée.', opts: OPTS.fr, step: 'Question', of: 'sur', back: 'Précédent', restart: 'Recommencer', score: 'Votre score', tipsTitle: 'Vos prochaines étapes', cta: 'Réserver un appel gratuit',
      qs: [
        { q: 'Votre étiquette mentionne-t-elle ingrédients, allergènes mis en évidence et tableau nutritionnel dans une langue européenne ?', tip: "Nous adaptons votre étiquette au règlement (UE) 1169/2011 et la traduisons dans la langue du pays de vente." },
        { q: 'Connaissez-vous la teneur en cadmium de votre chocolat (analyse en laboratoire) ?', tip: 'Une analyse de cadmium montre si vous respectez les limites européennes selon votre pourcentage de cacao.' },
        { q: "Pouvez-vous montrer la localisation GPS des parcelles d'où vient votre cacao ?", tip: 'Le RDUE exige la géolocalisation de chaque parcelle. Nous vous aidons à réunir ces données.' },
        { q: "Votre atelier a-t-il un certificat de sécurité alimentaire (BPF, ARCSA, HACCP ou similaire) ?", tip: "Les acheteurs européens demandent des preuves de sécurité alimentaire. Nous vous guidons vers le bon certificat." },
        { q: 'Pouvez-vous produire un volume stable et expédier une première commande en deux mois ?', tip: 'Nous planifions ensemble capacité, emballage et logistique pour une première commande sans stress.' },
      ],
      levels: {
        high: { t: "Votre chocolat est presque prêt pour l'Europe !", d: 'Vous avez une base solide. Avec quelques derniers ajustements, nous emportons vos échantillons lors de notre prochain voyage.' },
        mid: { t: 'Vous êtes sur la bonne voie', d: 'Plusieurs points sont déjà en ordre. Il reste quelques étapes importantes que nous réglons ensemble en quelques semaines.' },
        low: { t: 'Un bon point de départ', d: "Il reste du travail, et c'est exactement pour cela que nous existons. Nous vous guidons pas à pas." },
      } },
    stories: { eyebrow: 'Témoignages clients', title: 'Des chocolatiers qui ont déjà franchi le pas', example: 'Exemple', note: "Exemples illustratifs du déroulement d'une collaboration.",
      items: [
        { name: 'María', company: 'Cacao de la Sierra', city: 'Quito', text: "Notre étiquette n'était pas conforme. ChocoRoute l'a corrigée, a emporté nos échantillons en Belgique et aujourd'hui nous vendons dans deux épiceries fines." },
        { name: 'Andrés', company: 'Arriba Nacional Bars', city: 'Guayaquil', text: "L'analyse de cadmium nous inquiétait. Nous avons ajusté la recette avec leur aide et notre première palette est partie pour les Pays-Bas." },
        { name: 'Lucía', company: 'Chocolates Manabí', city: 'Portoviejo', text: 'Nous sommes une petite entreprise familiale. Grâce à la commission dégressive, nous avons pu démarrer sans grand risque.' },
      ] },
  },
  nl: {
    products: { eyebrow: 'Al uw chocoladeproducten', title: 'Van reep tot praline: wij brengen uw volledige gamma naar Europa', intro: 'Wij werken niet alleen met repen. Wij begeleiden alle chocolade-eindproducten die in Ecuador gemaakt worden.', items: ['Repen en tabletten', 'Bonbons (in België: pralines)', 'Truffels', 'Chocoladepasta en broodbeleg', 'Drinkchocolade', 'Dragees en omhulde vruchten', 'Bakchocolade', 'Geschenkdozen'] },
    check: { shorts: ['Etiket', 'Cadmium', 'Geolocatie (EUDR)', 'Voedselveiligheid', 'Volume'], sendTitle: 'Stuur ons uw resultaat', namePh: 'Naam / bedrijf (optioneel)', sendBtn: 'Stuur mijn resultaat via WhatsApp', msgIntro: 'Hallo ChocoRoute, dit is mijn resultaat van de Exportcheck:', msgFrom: 'Van', share: 'Deel deze check via WhatsApp', shareText: 'Hoe klaar is uw chocolade voor Europa? Doe gratis de Exportcheck van ChocoRoute:', discover: 'Ontdek ChocoRoute', eyebrow: 'Gratis Exportcheck', title: 'Hoe klaar is uw chocolade voor Europa?', intro: 'Beantwoord 5 vragen en zie meteen uw resultaat. Wij bewaren geen gegevens.', opts: OPTS.nl, step: 'Vraag', of: 'van', back: 'Vorige', restart: 'Opnieuw beginnen', score: 'Uw score', tipsTitle: 'Uw volgende stappen', cta: 'Gratis gesprek boeken',
      qs: [
        { q: 'Staan ingrediënten, benadrukte allergenen en een voedingswaardetabel in een Europese taal op uw etiket?', tip: 'Wij passen uw etiket aan volgens Verordening (EU) 1169/2011 en vertalen het naar de taal van het verkoopland.' },
        { q: 'Kent u het cadmiumgehalte van uw chocolade (labo-analyse)?', tip: 'Een cadmiumanalyse toont of u binnen de Europese limiet voor uw cacaopercentage blijft.' },
        { q: 'Kunt u de gps-locatie tonen van de percelen waar uw cacao vandaan komt?', tip: 'De EUDR vraagt de geolocatie van elk perceel. Wij helpen u die gegevens te verzamelen.' },
        { q: 'Heeft uw atelier een voedselveiligheidscertificaat (GMP, ARCSA, HACCP of gelijkaardig)?', tip: 'Europese inkopers vragen bewijs van voedselveiligheid. Wij begeleiden u naar het juiste certificaat.' },
        { q: 'Kunt u een stabiel volume produceren en binnen twee maanden een eerste order verzenden?', tip: 'Samen plannen we capaciteit, verpakking en logistiek, zodat uw eerste order zonder stress vertrekt.' },
      ],
      levels: {
        high: { t: 'Uw chocolade is bijna klaar voor Europa!', d: 'U heeft een stevige basis. Met enkele laatste aanpassingen nemen we uw monsters mee op onze volgende reis.' },
        mid: { t: 'U bent goed op weg', d: 'Verschillende punten zijn al in orde. Er blijven enkele belangrijke stappen over die we samen in enkele weken oplossen.' },
        low: { t: 'Een goed vertrekpunt', d: 'Er is nog werk, en precies daarvoor bestaan wij. We begeleiden u stap voor stap.' },
      } },
    stories: { eyebrow: 'Klantverhalen', title: 'Chocolademakers die de stap al zetten', example: 'Voorbeeld', note: 'Illustratieve voorbeelden van hoe een samenwerking verloopt.',
      items: [
        { name: 'María', company: 'Cacao de la Sierra', city: 'Quito', text: 'Ons etiket voldeed niet aan de Europese regels. ChocoRoute corrigeerde het, nam onze monsters mee naar België en vandaag verkopen we in twee speciaalzaken.' },
        { name: 'Andrés', company: 'Arriba Nacional Bars', city: 'Guayaquil', text: 'De cadmiumanalyse baarde ons zorgen. Met hun hulp pasten we het recept aan en onze eerste pallet vertrok naar Nederland.' },
        { name: 'Lucía', company: 'Chocolates Manabí', city: 'Portoviejo', text: 'Wij zijn een klein familiebedrijf. Dankzij de dalende commissie konden we starten zonder groot risico.' },
      ] },
  },
  de: {
    products: { eyebrow: 'Alle Ihre Schokoladenprodukte', title: 'Von der Tafel bis zur Praline: Wir bringen Ihr ganzes Sortiment nach Europa', intro: 'Wir arbeiten nicht nur mit Tafeln. Wir begleiten alle Schokoladen-Endprodukte aus Ecuador.', items: ['Tafeln', 'Pralinen (in Belgien: pralines, sonst auch Bonbons)', 'Trüffel', 'Schokoaufstriche', 'Trinkschokolade', 'Dragees und überzogene Früchte', 'Backschokolade', 'Geschenkboxen'] },
    check: { shorts: ['Etikett', 'Cadmium', 'Geolokalisierung (EUDR)', 'Lebensmittelsicherheit', 'Volumen'], sendTitle: 'Senden Sie uns Ihr Ergebnis', namePh: 'Name / Unternehmen (optional)', sendBtn: 'Mein Ergebnis per WhatsApp senden', msgIntro: 'Hallo ChocoRoute, hier ist mein Exportcheck-Ergebnis:', msgFrom: 'Von', share: 'Diesen Check per WhatsApp teilen', shareText: 'Wie bereit ist Ihre Schokolade für Europa? Machen Sie kostenlos den Exportcheck von ChocoRoute:', discover: 'ChocoRoute entdecken', eyebrow: 'Kostenloser Exportcheck', title: 'Wie bereit ist Ihre Schokolade für Europa?', intro: 'Beantworten Sie 5 Fragen und sehen Sie sofort Ihr Ergebnis. Wir speichern keine Daten.', opts: OPTS.de, step: 'Frage', of: 'von', back: 'Zurück', restart: 'Neu starten', score: 'Ihre Punktzahl', tipsTitle: 'Ihre nächsten Schritte', cta: 'Kostenloses Gespräch buchen',
      qs: [
        { q: 'Zeigt Ihr Etikett Zutaten, hervorgehobene Allergene und eine Nährwerttabelle in einer europäischen Sprache?', tip: 'Wir passen Ihr Etikett an die Verordnung (EU) 1169/2011 an und übersetzen es in die Sprache des Verkaufslandes.' },
        { q: 'Kennen Sie den Cadmiumgehalt Ihrer Schokolade (Laboranalyse)?', tip: 'Eine Cadmiumanalyse zeigt, ob Sie den EU-Grenzwert für Ihren Kakaoanteil einhalten.' },
        { q: 'Können Sie den GPS-Standort der Flächen zeigen, von denen Ihr Kakao stammt?', tip: 'Die EUDR verlangt die Geolokalisierung jeder Fläche. Wir helfen Ihnen, diese Daten zu sammeln.' },
        { q: 'Hat Ihr Betrieb ein Lebensmittelsicherheitszertifikat (GMP, ARCSA, HACCP o. Ä.)?', tip: 'Europäische Einkäufer verlangen Nachweise zur Lebensmittelsicherheit. Wir begleiten Sie zum passenden Zertifikat.' },
        { q: 'Können Sie ein stabiles Volumen produzieren und innerhalb von zwei Monaten einen ersten Auftrag versenden?', tip: 'Gemeinsam planen wir Kapazität, Verpackung und Logistik, damit Ihr erster Auftrag stressfrei verschickt wird.' },
      ],
      levels: {
        high: { t: 'Ihre Schokolade ist fast bereit für Europa!', d: 'Sie haben eine solide Basis. Mit ein paar letzten Anpassungen nehmen wir Ihre Muster auf unserer nächsten Reise mit.' },
        mid: { t: 'Sie sind auf einem guten Weg', d: 'Mehrere Punkte sind schon in Ordnung. Einige wichtige Schritte bleiben, die wir gemeinsam in wenigen Wochen lösen.' },
        low: { t: 'Ein guter Ausgangspunkt', d: 'Es gibt noch einiges zu tun – genau dafür sind wir da. Wir begleiten Sie Schritt für Schritt.' },
      } },
    stories: { eyebrow: 'Kundengeschichten', title: 'Schokoladenhersteller, die den Schritt schon gewagt haben', example: 'Beispiel', note: 'Veranschaulichende Beispiele für den Ablauf einer Zusammenarbeit.',
      items: [
        { name: 'María', company: 'Cacao de la Sierra', city: 'Quito', text: 'Unser Etikett entsprach nicht den EU-Vorschriften. ChocoRoute hat es korrigiert, unsere Muster nach Belgien gebracht und heute verkaufen wir in zwei Feinkostläden.' },
        { name: 'Andrés', company: 'Arriba Nacional Bars', city: 'Guayaquil', text: 'Die Cadmiumanalyse machte uns Sorgen. Mit ihrer Hilfe haben wir die Rezeptur angepasst und unsere erste Palette ging in die Niederlande.' },
        { name: 'Lucía', company: 'Chocolates Manabí', city: 'Portoviejo', text: 'Wir sind ein kleiner Familienbetrieb. Dank der sinkenden Provision konnten wir ohne großes Risiko starten.' },
      ] },
  },
  it: {
    products: { eyebrow: 'Tutti i vostri prodotti di cioccolato', title: 'Dalla tavoletta alla pralina: portiamo tutta la vostra gamma in Europa', intro: 'Non lavoriamo solo con le tavolette. Accompagniamo tutti i prodotti finiti di cioccolato fatti in Ecuador.', items: ['Tavolette', 'Cioccolatini (in Belgio: praline)', 'Tartufi', 'Creme spalmabili', 'Cioccolata da bere', 'Confetti e frutta ricoperta', 'Cioccolato da pasticceria', 'Confezioni regalo'] },
    check: { shorts: ['Etichetta', 'Cadmio', 'Geolocalizzazione (EUDR)', 'Sicurezza alimentare', 'Volume'], sendTitle: 'Inviateci il vostro risultato', namePh: 'Nome / azienda (facoltativo)', sendBtn: 'Invia il mio risultato su WhatsApp', msgIntro: "Ciao ChocoRoute, ecco il mio risultato dell'Exportcheck:", msgFrom: 'Da', share: 'Condividi questo check su WhatsApp', shareText: "Quanto è pronto il vostro cioccolato per l'Europa? Fate gratis l'Exportcheck di ChocoRoute:", discover: 'Scopri ChocoRoute', eyebrow: 'Exportcheck gratuito', title: "Quanto è pronto il vostro cioccolato per l'Europa?", intro: 'Rispondete a 5 domande e vedete subito il risultato. Non salviamo alcun dato.', opts: OPTS.it, step: 'Domanda', of: 'di', back: 'Indietro', restart: 'Ricomincia', score: 'Il vostro punteggio', tipsTitle: 'I vostri prossimi passi', cta: 'Prenota una chiamata gratuita',
      qs: [
        { q: "L'etichetta riporta ingredienti, allergeni evidenziati e tabella nutrizionale in una lingua europea?", tip: "Adattiamo l'etichetta al Regolamento (UE) 1169/2011 e la traduciamo nella lingua del paese di vendita." },
        { q: 'Conoscete il contenuto di cadmio del vostro cioccolato (analisi di laboratorio)?', tip: "Un'analisi del cadmio mostra se rispettate i limiti UE per la vostra percentuale di cacao." },
        { q: 'Potete mostrare la posizione GPS degli appezzamenti da cui proviene il vostro cacao?', tip: "L'EUDR richiede la geolocalizzazione di ogni appezzamento. Vi aiutiamo a raccogliere questi dati." },
        { q: 'Il vostro laboratorio ha un certificato di sicurezza alimentare (GMP, ARCSA, HACCP o simile)?', tip: 'Gli acquirenti europei chiedono prove di sicurezza alimentare. Vi guidiamo verso il certificato giusto.' },
        { q: 'Potete produrre un volume stabile e spedire un primo ordine entro due mesi?', tip: 'Pianifichiamo insieme capacità, confezione e logistica perché il primo ordine parta senza stress.' },
      ],
      levels: {
        high: { t: "Il vostro cioccolato è quasi pronto per l'Europa!", d: 'Avete una base solida. Con qualche ultimo ritocco portiamo i vostri campioni nel nostro prossimo viaggio.' },
        mid: { t: 'Siete sulla buona strada', d: 'Diversi punti sono già in ordine. Restano alcuni passi importanti che risolviamo insieme in poche settimane.' },
        low: { t: 'Un buon punto di partenza', d: "C'è ancora lavoro da fare, ed è proprio per questo che esistiamo. Vi guidiamo passo dopo passo." },
      } },
    stories: { eyebrow: 'Storie dei clienti', title: 'Produttori di cioccolato che hanno già fatto il passo', example: 'Esempio', note: 'Esempi illustrativi di come si svolge una collaborazione.',
      items: [
        { name: 'María', company: 'Cacao de la Sierra', city: 'Quito', text: "La nostra etichetta non rispettava le norme europee. ChocoRoute l'ha corretta, ha portato i nostri campioni in Belgio e oggi vendiamo in due negozi specializzati." },
        { name: 'Andrés', company: 'Arriba Nacional Bars', city: 'Guayaquil', text: "L'analisi del cadmio ci preoccupava. Con il loro aiuto abbiamo modificato la ricetta e il nostro primo pallet è partito per i Paesi Bassi." },
        { name: 'Lucía', company: 'Chocolates Manabí', city: 'Portoviejo', text: 'Siamo una piccola impresa familiare. Grazie alla commissione decrescente abbiamo potuto iniziare senza grandi rischi.' },
      ] },
  },
};
