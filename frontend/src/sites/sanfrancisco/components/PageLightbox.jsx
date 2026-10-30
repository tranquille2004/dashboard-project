import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const isZoomable = (img, root) =>
  img.closest('[data-lightbox-root]') === root &&
  !img.closest('a, button, [data-no-lightbox]') &&
  img.getBoundingClientRect().width >= 120;

// Click any content photo on a page to enlarge it and browse all photos of that page
export const PageLightbox = ({ children }) => {
  const rootRef = useRef(null);
  const [photos, setPhotos] = useState([]);
  const [index, setIndex] = useState(-1);
  const touchX = useRef(null);
  const open = index >= 0;

  useEffect(() => {
    const root = rootRef.current;
    const onClick = (e) => {
      const img = e.target.closest('img');
      if (!img || !isZoomable(img, root)) return;
      const list = Array.from(root.querySelectorAll('img')).filter((i) => isZoomable(i, root));
      setPhotos(list.map((i) => ({ src: i.currentSrc || i.src, alt: i.alt })));
      setIndex(list.indexOf(img));
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  const go = useCallback((d) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length]);
  const close = () => setIndex(-1);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, go]);

  return (
    <div ref={rootRef} data-lightbox-root className="sf-zoomable">
      <style>{`.sf-zoomable img { cursor: zoom-in; } .sf-zoomable a img, .sf-zoomable [data-no-lightbox] img { cursor: inherit; }`}</style>
      {children}
      {open && photos[index] && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={close}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touchX.current ?? 0);
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
          data-testid="page-lightbox"
        >
          <img src={photos[index].src} alt={photos[index].alt} className="max-h-[88vh] max-w-[92vw] object-contain rounded shadow-2xl" style={{ cursor: 'default' }} onClick={(e) => e.stopPropagation()} data-testid="page-lightbox-image" />
          <button onClick={close} className="absolute top-5 right-5 text-white/80 hover:text-gold transition-colors" aria-label="Cerrar" data-testid="page-lightbox-close"><X size={34} /></button>
          {photos.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 md:left-8 text-white/80 hover:text-gold transition-colors p-2" aria-label="Anterior" data-testid="page-lightbox-prev"><ChevronLeft size={44} /></button>
              <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 md:right-8 text-white/80 hover:text-gold transition-colors p-2" aria-label="Siguiente" data-testid="page-lightbox-next"><ChevronRight size={44} /></button>
              <div className="absolute bottom-5 text-white/70 text-sm tracking-widest" data-testid="page-lightbox-counter">{index + 1} / {photos.length}</div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PageLightbox;
