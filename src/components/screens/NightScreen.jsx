import { SectionShell } from '@/components/ui/SectionShell';
import { Typewriter } from '@/components/ui/Typewriter';
import { GlassCard } from '@/components/ui/GlassCard';
import { Stars, Fireflies, Sparkles } from '@/components/effects';
const LINES = [
    'Har koi kehta hai,',
    '"Main tere saath hoon."',
    'Lekin raat jitni gehri hoti hai...',
    'utna hi ehsaas hota hai...',
    'aakhir mein insaan',
    'apne dard ke saath',
    'akela hi hota hai.',
];
export function NightScreen() {
    return (<SectionShell id="night" reveal={false} background={<>
          <div className="pointer-events-none absolute inset-0" style={{
                background: 'linear-gradient(180deg, #3a0e22 0%, #5b1b3a 40%, #7a2552 75%, #b76e79 100%)',
            }}/>
          <Stars count={90} color="pink"/>
          <Fireflies count={28}/>
          <Sparkles count={14}/>
          {/* Moon */}
          <div className="pointer-events-none absolute" style={{
                top: '12%',
                right: '14%',
                width: '120px',
                height: '120px',
                borderRadius: '999px',
                background: 'radial-gradient(circle at 35% 35%, #fff 0%, #F7E7CE 45%, #FADADD 100%)',
                boxShadow: '0 0 80px 20px rgba(255,243,200,0.5), 0 0 140px 40px rgba(247,200,176,0.3)',
            }}/>
        </>}>
      <GlassCard dark glow className="mx-auto max-w-2xl px-8 py-14 text-center sm:px-14 sm:py-20">
        <p className="mb-8 font-script text-xl text-blush-200/80">raat kehta hai...</p>
        <Typewriter lines={LINES} typeSpeed={70} lineDelay={1000} className="font-display text-2xl italic leading-[1.8] text-blush-100 sm:text-3xl"/>
      </GlassCard>
    </SectionShell>);
}
