const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

export const IMG = {
  hero: U('photo-1791895949557-889543995fea'),
  about: U('photo-1743112412074-107329677542'),
  areas: [
    { name: 'Calpe', img: U('photo-1758897947210-ca8d04816b8e') },
    { name: 'Jávea', img: U('photo-1693155118996-55e09b051d56') },
    { name: 'Altea · Moraira', img: U('photo-1791895949570-7aa5cf12dca2') },
  ],
};

export const SAMPLE_PROPERTIES = [
  { id: 'demo-1', ref: 'SP-001', type: 'villa', town: 'Jávea', price: 895000, bedrooms: 4, bathrooms: 3, built: 280, plot: 1100, status: 'sale', featured: true, title: 'Villa moderne avec piscine', titles: { es: 'Villa moderna con piscina', en: 'Modern villa with pool', nl: 'Moderne villa met zwembad', de: 'Moderne Villa mit Pool', ru: 'Современная вилла с бассейном' }, description: '', photos: [U('photo-1600596542815-ffad4c1539a9')] },
  { id: 'demo-2', ref: 'SP-002', type: 'apartment', town: 'Calpe', price: 345000, bedrooms: 2, bathrooms: 2, built: 95, plot: 0, status: 'sale', featured: true, title: 'Appartement vue mer avec terrasse', titles: { es: 'Apartamento con vistas al mar y terraza', en: 'Sea-view apartment with terrace', nl: 'Appartement met zeezicht en terras', de: 'Wohnung mit Meerblick und Terrasse', ru: 'Апартаменты с видом на море и террасой' }, description: '', photos: [U('photo-1705095605806-4b2936e90471'), U('photo-1670329436834-7de13ef9630a')] },
  { id: 'demo-3', ref: 'SP-003', type: 'villa', town: 'Altea', price: 1250000, bedrooms: 5, bathrooms: 4, built: 340, plot: 1500, status: 'sale', featured: true, title: 'Villa méditerranéenne dans les collines', titles: { es: 'Villa mediterránea en las colinas', en: 'Mediterranean villa in the hills', nl: 'Mediterrane villa in de heuvels', de: 'Mediterrane Villa in den Hügeln', ru: 'Средиземноморская вилла на холмах' }, description: '', photos: [U('photo-1633368098496-be7b5571547c')] },
  { id: 'demo-4', ref: 'SP-004', type: 'townhouse', town: 'Moraira', price: 465000, bedrooms: 3, bathrooms: 2, built: 160, plot: 300, status: 'reserved', featured: false, title: 'Maison de caractère avec piscine', titles: { es: 'Casa con encanto y piscina', en: 'Character house with pool', nl: 'Karaktervolle woning met zwembad', de: 'Charmantes Haus mit Pool', ru: 'Дом с характером и бассейном' }, description: '', photos: [U('photo-1649547969365-0e252c8cbf61')] },
];

export const fmtPrice = (n) => (n ? `${Number(n).toLocaleString('fr-FR')} €` : '—');
