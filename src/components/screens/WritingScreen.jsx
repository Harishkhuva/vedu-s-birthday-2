import { SectionShell } from '@/components/ui/SectionShell';
import { Typewriter } from '@/components/ui/Typewriter';
const LINES = [
    'Subah se shaam ho gayi...',
    'Shaam se raat...',
    'Zindagi chal to rahi hai...',
    'Par pata nahi...',
    'jee kyun nahi ja rahi.',
];
export function WritingScreen() {
    return (<SectionShell id="writing" reveal={false} petals sparkles background={<div className="pointer-events-none absolute inset-0" style={{
                background: 'linear-gradient(180deg, #FFF5F7 0%, #FADADD 60%, #F8BBD0 100%)',
            }}/>}>
      <div className="relative mx-auto max-w-2xl px-8 py-16 sm:px-16 sm:py-20" style={{
            background: 'repeating-linear-gradient(transparent, transparent 38px, rgba(248,187,208,0.35) 39px, rgba(248,187,208,0.35) 40px)',
            borderRadius: '6px',
            boxShadow: '0 30px 70px -20px rgba(233,30,99,0.35), inset 0 0 0 1px rgba(255,255,255,0.7)',
            backgroundBlendMode: 'multiply',
            backgroundColor: 'rgba(255,253,252,0.92)',
        }}>
        {/* paper edges */}
        <div className="pointer-events-none absolute inset-0" style={{
            borderRadius: '6px',
            boxShadow: 'inset 0 0 40px rgba(183,110,121,0.15)',
        }}/>
        <p className="mb-6 text-center font-script text-xl text-blush-700/70">kuch alfaaz</p>
        <Typewriter lines={LINES} typeSpeed={75} lineDelay={1000} className="font-display text-2xl leading-[1.9] text-blush-700 sm:text-3xl"/>
        <p className="mt-10 text-right font-script text-lg text-blush-700/60">— for you</p>
      </div>
    </SectionShell>);
}
