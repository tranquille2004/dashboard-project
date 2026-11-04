import { useSFContent } from '../contexts/SFContentContext';
import React from 'react';
import { Utensils, Coffee } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Restaurante = () => {
  const sfContent = useSFContent();
  const { language } = useLanguage();
  const t = translations;

  const labels = {
    title: { es:'Restaurante', en:'Restaurant', fr:'Restaurant', it:'Ristorante', de:'Restaurant' },
    subtitle: {
      es:'Cocina campestre auténtica en el corazón de la hacienda.',
      en:'Authentic country cuisine at the heart of the hacienda.',
      fr:'Cuisine champêtre authentique au cœur de la hacienda.',
      it:'Cucina campestre autentica nel cuore della hacienda.',
      de:'Authentische Landküche im Herzen der Hacienda.'
    },
    breakfast: { es:'Desayuno Campestre', en:'Country Breakfast', fr:'Petit-déjeuner Champêtre', it:'Colazione Campestre', de:'Ländliches Frühstück' },
    breakfastDesc: {
      es:'Comienza tu día con un desayuno tradicional ecuatoriano: huevos, queso fresco, frutas de temporada, pan, café o chocolate caliente.',
      en:'Start your day with a traditional Ecuadorian breakfast: eggs, fresh cheese, seasonal fruits, bread, coffee or hot chocolate.',
      fr:'Commencez votre journée avec un petit-déjeuner équatorien traditionnel: œufs, fromage frais, fruits de saison, pain, café ou chocolat chaud.',
      it:'Inizia la giornata con una colazione tradizionale ecuadoriana: uova, formaggio fresco, frutta di stagione, pane, caffè o cioccolata calda.',
      de:'Beginnen Sie Ihren Tag mit einem traditionellen ecuadorianischen Frühstück: Eier, frischer Käse, Saisonfrüchte, Brot, Kaffee oder heiße Schokolade.'
    },
    mainTitle: { es:'Menú Principal', en:'Main Menu', fr:'Menu Principal', it:'Menu Principale', de:'Hauptmenü' },
    mainDesc: {
      es:'Platos tradicionales preparados con ingredientes frescos y locales. Especialidades de la cocina ecuatoriana y opciones para toda la familia.',
      en:'Traditional dishes prepared with fresh local ingredients. Ecuadorian specialties and options for the whole family.',
      fr:'Plats traditionnels préparés avec des ingrédients frais et locaux. Spécialités équatoriennes et options pour toute la famille.',
      it:'Piatti tradizionali preparati con ingredienti freschi e locali. Specialità ecuadoriane e opzioni per tutta la famiglia.',
      de:'Traditionelle Gerichte mit frischen, lokalen Zutaten. Ecuadorianische Spezialitäten und Optionen für die ganze Familie.'
    },
    galleryTitle: { es:'Nuestros Platos', en:'Our Dishes', fr:'Nos Plats', it:'I Nostri Piatti', de:'Unsere Gerichte' },
    comingSoon: { es:'Carta completa próximamente', en:'Full menu coming soon', fr:'Carte complète bientôt', it:'Menu completo prossimamente', de:'Vollständige Karte bald verfügbar' },
    reserveLabel: { es:'Reservar mesa por WhatsApp', en:'Reserve a table via WhatsApp', fr:'Réserver une table sur WhatsApp', it:'Prenota un tavolo via WhatsApp', de:'Tisch per WhatsApp reservieren' }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero with background image */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={sfContent.photos.hero_restaurante} alt="Restaurante" className="w-full h-full object-cover" style={{objectPosition: "center 47%"}} fetchpriority="high" decoding="async" />
          <div className="absolute inset-0" style={{
            background:'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.30) 40%, rgba(0,0,0,0.85) 100%)'
          }} />
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-gold mb-4 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">🍽️ {labels.title[language]}</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-cream max-w-3xl mx-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]" style={{color:'#F5E6CA'}}>{labels.subtitle[language]}</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-lg border border-gold/20">
            <Coffee size={40} className="text-gold mb-4" />
            <h2 className="text-2xl font-bold text-gold mb-3">{labels.breakfast[language]}</h2>
            <p className="text-cream/80 leading-relaxed" style={{color:'rgba(245,230,202,0.8)'}}>{labels.breakfastDesc[language]}</p>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-lg border border-gold/20">
            <Utensils size={40} className="text-gold mb-4" />
            <h2 className="text-2xl font-bold text-gold mb-3">{labels.mainTitle[language]}</h2>
            <p className="text-cream/80 leading-relaxed" style={{color:'rgba(245,230,202,0.8)'}}>{labels.mainDesc[language]}</p>
            <p className="text-gold mt-4 text-sm italic">— {labels.comingSoon[language]} —</p>
          </div>
        </div>

        <div className="mb-14" data-testid="restaurant-gallery">
          <h2 className="text-3xl font-bold text-gold text-center mb-8">{labels.galleryTitle[language]}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {sfContent.galleries.restaurante.map((ph, idx) => (
              <img key={ph.src + idx} src={ph.src} alt={`${labels.galleryTitle[language]} ${idx + 1}`} className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.7rem)] lg:w-[calc(25%-0.75rem)] aspect-[3/4] object-cover rounded-lg shadow-lg border border-gold/10 hover:border-gold/40 hover:scale-105 transition-all" loading="lazy" decoding="async" data-testid={`restaurant-photo-${idx + 1}`} />
            ))}
          </div>
        </div>

        <div className="text-center">
          <a href={t.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-10 py-4 bg-gold text-black font-bold rounded-lg hover:bg-gold/90 transition-all shadow-lg text-lg">
            📱 {labels.reserveLabel[language]}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Restaurante;
