import { useRef, useState } from 'react';
import { SectionShell } from '@/components/ui/SectionShell';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { Lightbox } from '@/components/ui/Lightbox';
import { range, randomBetween } from '@/lib/utils';

const WALL = [
  {
    image: '/images/WhatsApp Image 2025-08-08 at 20.27.05_cfba4ede.jpg',
    caption: 'the beginning',
    ratio: 'portrait',
  },
  {
    image: '/images/WhatsApp Image 2025-08-08 at 20.26.11_bcfa2916.jpg',
    caption: 'that smile',
    ratio: 'landscape',
  },
  {
    image: '/images/IMG-20250329-WA0016.jpg',
    caption: 'golden hour',
    ratio: 'portrait',
  },
  {
    image: '/images/WhatsApp Image 2025-08-08 at 15.46.10_6d94db58.jpg',
    caption: 'a moment with you',
    ratio: 'square',
  },
  {
    image: '/images/20250808_134753.jpg',
    caption: 'somewhere beautiful',
    ratio: 'portrait',
  },
  {
    image: '/images/IMG-20250329-WA0012.jpg',
    caption: 'that little happiness',
    ratio: 'landscape',
  },
  {
    image: '/images/IMG-20250329-WA0015.jpg',
    caption: 'just you',
    ratio: 'square',
  },
  {
    image: '/images/WhatsApp Image 2025-08-08 at 20.26.11_bcfa2916.jpg',
    caption: 'my favorite view',
    ratio: 'portrait',
  },
  {
    image: '/images/Snapchat-81601729.jpg',
    caption: 'a good day',
    ratio: 'landscape',
  },
];

const POS = range(9).map((i) => ({
  rot: randomBetween(-8, 8),
  col: i % 3,
  row: Math.floor(i / 3),
}));

export function GalleryScreen() {
  const [open, setOpen] = useState(null);
  const gridRef = useRef(null);

  function onMove(e) {
    const grid = gridRef.current;

    if (!grid) return;

    const cards = grid.querySelectorAll('[data-3d]');
    const rect = grid.getBoundingClientRect();

    const mx =
      (e.clientX - rect.left) / rect.width - 0.5;

    const my =
      (e.clientY - rect.top) / rect.height - 0.5;

    cards.forEach((card) => {
      card.style.transform = `
        perspective(800px)
        rotateY(${mx * 12}deg)
        rotateX(${-my * 12}deg)
        translateY(-4px)
      `;
    });
  }

  function onLeave() {
    const grid = gridRef.current;

    if (!grid) return;

    grid.querySelectorAll('[data-3d]').forEach((card) => {
      const i = Number(card.dataset.i);

      card.style.transform = `
        perspective(800px)
        rotateY(0)
        rotateX(0)
        rotate(${POS[i].rot}deg)
      `;
    });
  }

  return (
    <SectionShell
      id="gallery"
      reveal={false}
      petals
      sparkles
      background={
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #FFF5F7, #FADADD, #FFC0CB)',
          }}
        />
      }
    >
      {/* Section heading */}
      <div className="mb-12 text-center">
        <p className="font-script text-2xl text-blush-700/80">
          moments
        </p>

        <h2 className="font-display text-4xl text-blush-700 sm:text-5xl">
          Little Pieces of Us
        </h2>

        <p className="mt-3 text-base text-blush-600/80">
          a few frames worth keeping
        </p>
      </div>

      {/* Gallery */}
      <div
        ref={gridRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8"
      >
        {WALL.map((p, i) => (
          <div
            key={i}
            data-3d
            data-i={i}
            className="card-3d cursor-pointer"
            style={{
              transform: `
                perspective(800px)
                rotateY(0)
                rotateX(0)
                rotate(${POS[i].rot}deg)
              `,
              opacity: 0,
            }}
            ref={(el) => {
              if (!el) return;

              const obs = new IntersectionObserver(
                ([entry]) => {
                  if (entry.isIntersecting) {
                    el.style.transition =
                      'transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease';

                    el.style.opacity = '1';

                    obs.disconnect();
                  }
                },
                {
                  threshold: 0.1,
                }
              );

              obs.observe(el);
            }}
            onClick={() => setOpen(i)}
            data-cursor="hover"
          >
            <div className="polaroid">
              <PhotoPlaceholder
                src={p.image}
                caption={p.caption}
                ratio={p.ratio}
              />

              <p className="mt-3 text-center font-script text-lg text-blush-700">
                {p.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        items={WALL}
        index={open}
        onClose={() => setOpen(null)}
        onNav={(i) => setOpen(i)}
      />
    </SectionShell>
  );
}