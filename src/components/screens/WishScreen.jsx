import { SectionShell } from '@/components/ui/SectionShell';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Stars } from '@/components/effects';
const LINES = [
    'May all your dreams come true.',
    'May you always smile.',
    'May life always be kind to you.',
    'Happy Birthday.',
];
export function WishScreen() {
    const ref = useScrollReveal({ y: 50, duration: 1.3 });
    return (<SectionShell id="wish" reveal={false} petals sparkles hearts background={<>
          <div className="pointer-events-none absolute inset-0" style={{
                background: 'radial-gradient(circle at 50% 30%, #fff 0%, #FFF5F7 40%, #FADADD 100%)',
            }}/>
          <Stars count={40}/>
        </>}>
      <div ref={ref} className="mx-auto max-w-2xl px-6 text-center">
        <p className="mb-6 font-script text-2xl text-blush-700/80">a wish for you</p>
        <div className="space-y-5 font-display text-3xl italic leading-relaxed text-blush-700 sm:text-4xl">
          {LINES.map((l, i) => (<p key={i} style={{
                opacity: 0,
                animation: `wishIn 1s ease ${i * 0.6}s forwards`,
            }}>
              {l}
            </p>))}
        </div>
      </div>
      <style>{`@keyframes wishIn {
        from { opacity: 0; transform: translateY(20px); filter: blur(6px); }
        to { opacity: 1; transform: translateY(0); filter: blur(0); }
      }`}</style>
    </SectionShell>);
}
