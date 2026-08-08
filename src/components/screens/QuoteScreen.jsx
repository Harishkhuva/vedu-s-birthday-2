import { SectionShell } from '@/components/ui/SectionShell';
import { Typewriter } from '@/components/ui/Typewriter';
import { GlassCard } from '@/components/ui/GlassCard';
import { Rain, Sparkles } from '@/components/effects';
const LINES = [
    'Some people become memories.',
    'Some become lessons.',
    'And some...',
    'become both.',
];
export function QuoteScreen() {
    return (<SectionShell id="quote" reveal={false} background={<>
          <div className="pointer-events-none absolute inset-0" style={{
                background: 'linear-gradient(180deg, rgba(255,245,247,0.4), rgba(248,187,208,0.25))',
            }}/>
          <Rain count={70}/>
          <Sparkles count={18}/>
        </>}>
      <GlassCard glow className="mx-auto max-w-2xl px-8 py-14 text-center sm:px-14 sm:py-20">
        <p className="mb-8 font-script text-xl text-blush-700/70">a thought, in the rain</p>
        <Typewriter lines={LINES} typeSpeed={70} lineDelay={900} className="font-display text-3xl italic leading-relaxed text-blush-700 sm:text-5xl"/>
      </GlassCard>
    </SectionShell>);
}
