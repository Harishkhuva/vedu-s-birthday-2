import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function Lightbox({ items, index, onClose, onNav }) {
  const open = index !== null;

  const [animKey, setAnimKey] = useState(0);

  // Prevent background scrolling while lightbox is open
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [open]);

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (!open) return;

      if (e.key === 'Escape') {
        onClose();
      }

      if (e.key === 'ArrowRight' && index !== null) {
        onNav((index + 1) % items.length);
      }

      if (e.key === 'ArrowLeft' && index !== null) {
        onNav(
          (index - 1 + items.length) % items.length
        );
      }
    }

    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, items.length, onClose, onNav]);

  // Animation when changing image
  useEffect(() => {
    setAnimKey((key) => key + 1);
  }, [index]);

  if (!open || index === null) {
    return null;
  }

  const item = items[index];

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
      style={{
        background: 'rgba(43,12,28,0.55)',
        backdropFilter: 'blur(14px)',
      }}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full glass text-blush-700 transition hover:scale-110"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Previous button */}
      <button
        className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass text-blush-700 transition hover:scale-110 sm:left-6"
        onClick={(e) => {
          e.stopPropagation();

          onNav(
            (index - 1 + items.length) % items.length
          );
        }}
        aria-label="Previous"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Main image */}
      <div
        key={animKey}
        className="lb-fade relative max-h-[85vh] w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="polaroid mx-auto max-w-md rotate-[-2deg]">

          <PhotoPlaceholder
            src={item.image}
            ratio={item.ratio ?? 'portrait'}
            caption={item.caption}
          />

          {item.caption && (
            <p className="mt-3 text-center font-script text-2xl text-blush-700">
              {item.caption}
            </p>
          )}

        </div>

        {/* Counter */}
        <div className="mt-4 text-center text-sm uppercase tracking-[0.3em] text-white/80">
          {index + 1} / {items.length}
        </div>
      </div>

      {/* Next button */}
      <button
        className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass text-blush-700 transition hover:scale-110 sm:right-6"
        onClick={(e) => {
          e.stopPropagation();

          onNav(
            (index + 1) % items.length
          );
        }}
        aria-label="Next"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}