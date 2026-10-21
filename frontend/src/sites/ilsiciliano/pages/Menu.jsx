import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { Download, ExternalLink, QrCode } from 'lucide-react';

const TOTAL_PAGES = 16;

const Menu = () => {
  const { language } = useLanguage();
  const t = translations.menu;

  // Public PDF path — served by backend /api/images/ and proxied through Cloudflare Worker /images/
  const menuPdfPath = '/api/images/ilsiciliano/menu/il-siciliano-menu.pdf';
  const menuDownloadPath = '/api/images/ilsiciliano/menu/il-siciliano-menu.pdf';

  // QR code ALWAYS points to the production menu PAGE (not preview, not raw PDF)
  const menuFullUrl = 'https://www.ilsiciliano-santodomingo.com/menu';

  // Pre-generated branded QR hosted locally (gold on black, high error correction)
  const qrCodeUrl = '/downloads/il-siciliano-menu-qr-branded.png';

  // Pre-rendered PDF pages as images — only used on mobile (iframe PDF doesn't work on phones)
  const pages = Array.from({ length: TOTAL_PAGES }, (_, i) =>
    `/api/images/ilsiciliano/menu/pages/page-${String(i + 1).padStart(2, '0')}.jpg`
  );

  const copy = {
    scanTitle: {
      nl: 'Scan het menu',
      fr: 'Scannez le menu',
      en: 'Scan the menu',
      es: 'Escanee el menú',
      de: 'Menü scannen',
      it: 'Scansiona il menu'
    },
    scanDescription: {
      nl: 'Scan de QR-code met je telefoon om het menu direct te openen',
      fr: 'Scannez le QR code avec votre téléphone pour ouvrir le menu directement',
      en: 'Scan the QR code with your phone to open the menu directly',
      es: 'Escanee el código QR con su teléfono para abrir el menú directamente',
      de: 'Scannen Sie den QR-Code mit Ihrem Telefon, um das Menü direkt zu öffnen',
      it: 'Scansiona il QR code con il telefono per aprire il menu direttamente'
    },
    downloadQr: {
      nl: 'QR-code downloaden',
      fr: 'Télécharger le QR code',
      en: 'Download QR code',
      es: 'Descargar código QR',
      de: 'QR-Code herunterladen',
      it: 'Scarica QR code'
    },
    downloadDescription: {
      nl: 'Download onze menukaart als PDF',
      fr: 'Téléchargez notre carte en PDF',
      en: 'Download our menu as PDF',
      es: 'Descargue nuestro menú en PDF',
      de: 'Laden Sie unsere Speisekarte als PDF herunter',
      it: 'Scarica il nostro menu in PDF'
    },
    pageLabel: {
      nl: 'Pagina',
      fr: 'Page',
      en: 'Page',
      es: 'Página',
      de: 'Seite',
      it: 'Pagina'
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gold mb-4">
            {t.title[language]}
          </h1>
          <p className="text-xl text-gray-300">{t.subtitle[language]}</p>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>

        {/* DESKTOP / TABLET: Embedded PDF iframe (original behavior) */}
        <div className="mb-12 animate-fade-in hidden md:block" data-testid="menu-pdf-desktop">
          <div className="bg-gradient-to-br from-gray-900 to-black p-3 sm:p-4 rounded-lg border-2 border-gold/30 shadow-2xl">
            <iframe
              src={menuPdfPath}
              title="Menu Il Siciliano"
              className="w-full rounded-lg bg-white"
              style={{ height: '90vh', minHeight: '600px', border: 'none' }}
              data-testid="menu-pdf-viewer"
            />
          </div>
        </div>

        {/* MOBILE: Scrollable image gallery (iframes don't render PDFs on mobile browsers) */}
        <div className="mb-12 animate-fade-in md:hidden" data-testid="menu-pages-mobile">
          <div className="space-y-4">
            {pages.map((src, idx) => (
              <div
                key={src}
                className="relative bg-gradient-to-br from-gray-900 to-black p-2 rounded-lg border-2 border-gold/30 shadow-2xl overflow-hidden"
              >
                <img
                  src={src}
                  alt={`${copy.pageLabel[language]} ${idx + 1}`}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  className="w-full h-auto rounded-md bg-white block"
                  data-testid={`menu-page-${idx + 1}`}
                />
                <div className="absolute top-3 right-3 bg-black/80 text-gold text-xs font-semibold px-3 py-1 rounded-full border border-gold/40">
                  {copy.pageLabel[language]} {idx + 1} / {TOTAL_PAGES}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download + QR Side by Side on Desktop, Stacked on Mobile */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {/* Download Card */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-lg border-2 border-gold/30 shadow-2xl text-center animate-fade-in flex flex-col justify-between">
            <div>
              <Download size={48} className="text-gold mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-3">
                {t.download[language]}
              </h2>
              <p className="text-gray-300 mb-6">
                {copy.downloadDescription[language]}
              </p>
            </div>
            <a
              href={menuDownloadPath}
              download="menu-ilsiciliano.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-gold text-black font-bold rounded-lg hover:bg-gold/90 transition-all duration-300 transform hover:scale-105 shadow-lg mx-auto"
              data-testid="menu-download-button"
            >
              <Download className="mr-2" size={20} />
              {t.download[language]}
              <ExternalLink className="ml-2" size={20} />
            </a>
          </div>

          {/* QR Code Card */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-lg border-2 border-gold/30 shadow-2xl text-center animate-fade-in flex flex-col justify-between">
            <div>
              <QrCode size={48} className="text-gold mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-3">
                {copy.scanTitle[language]}
              </h2>
              <p className="text-gray-300 mb-6">
                {copy.scanDescription[language]}
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-black border-2 border-gold rounded-lg p-3 inline-block">
                <img
                  src={qrCodeUrl}
                  alt="QR code menu Il Siciliano"
                  className="w-48 h-48 sm:w-56 sm:h-56"
                  data-testid="menu-qr-code"
                />
              </div>
              <a
                href={qrCodeUrl}
                download="il-siciliano-menu-qr.png"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold hover:text-black transition-all duration-300"
                data-testid="qr-download-button"
              >
                <Download className="mr-2" size={18} />
                {copy.downloadQr[language]}
              </a>
            </div>
          </div>
        </div>

        {/* Feature Images — Smaller below PDF */}
        <div className="grid md:grid-cols-3 gap-6">
          <img
            src="/api/images/ilsiciliano/gallery/gallery-03.jpg"
            alt="Antipasto siciliano"
            className="w-full h-48 object-cover rounded-lg shadow-xl border border-gold/20 hover:scale-105 transition-transform duration-500"
          />
          <img
            src="/api/images/ilsiciliano/menu/pizza.jpg"
            alt="Pizza"
            className="w-full h-48 object-cover object-[75%_25%] rounded-lg shadow-xl border border-gold/20 hover:scale-105 transition-transform duration-500"
          />
          <img
            src="/api/images/ilsiciliano/menu/dish1.jpg"
            alt="Pasta signature"
            className="w-full h-48 object-cover rounded-lg shadow-xl border border-gold/20 hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Menu;
