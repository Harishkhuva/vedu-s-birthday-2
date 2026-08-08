import { useState } from 'react';
import { SectionShell } from '@/components/ui/SectionShell';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { Lightbox } from '@/components/ui/Lightbox';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { range, randomBetween } from '@/lib/utils';
const PHOTOS = [
    { caption: 'the beginning', ratio: 'portrait' },
    { caption: 'that smile', ratio: 'landscape' },
    { caption: 'golden hour', ratio: 'portrait' },
    { caption: 'us', ratio: 'square' },
    { caption: 'somewhere quiet', ratio: 'landscape' },
    { caption: 'a good day', ratio: 'portrait' },
];
const ROT = range(6).map(() => randomBetween(-6, 6));
export function PhotoRevealScreen() {
    const [open, setOpen] = useState(null);
    const ref = useScrollReveal({ y: 50, duration: 1.2 });
    return (<SectionShell id="polaroids" petals hearts className="" reveal={false}>
      <div className="mb-12 text-center" ref={ref}>
        <p className="font-script text-2xl text-blush-700/80">moments</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-6xl">Little Pieces of Us</h2>
        <p className="mt-3 text-blush-700/70">a few frames worth keeping</p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((p, i) => (<div key={i} className={`polaroid mx-auto w-full max-w-xs cursor-pointer ${i % 2 ? 'mt-10' : ''}`} style={{
                transform: `rotate(${ROT[i]}deg)`,
                opacity: 0,
            }} ref={(el) => {
                if (!el)
                    return;
                const obs = new IntersectionObserver(([e]) => {
                    if (e.isIntersecting) {
                        el.style.transition =
                            'transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease, box-shadow 0.5s ease';
                        el.style.opacity = '1';
                        el.style.transform = `rotate(${ROT[i]}deg) translateY(0)`;
                        obs.disconnect();
                    }
                }, { threshold: 0.2 });
                obs.observe(el);
            }} onClick={() => setOpen(i)} onMouseEnter={(e) => {
                e.currentTarget.style.transform = `rotate(0deg) translateY(-8px) scale(1.03)`;
            }} onMouseLeave={(e) => {
                e.currentTarget.style.transform = `rotate(${ROT[i]}deg) translateY(0)`;
            }} data-cursor="hover">
            <PhotoPlaceholder ratio={p.ratio}/>
            <p className="mt-3 text-center font-script text-xl text-blush-700">{p.caption}</p>
          </div>))}
      </div>

      <Lightbox items={PHOTOS} index={open} onClose={() => setOpen(null)} onNav={(i) => setOpen(i)}/>
    </SectionShell>);
}
