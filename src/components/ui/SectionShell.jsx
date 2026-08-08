import { Petals, Sparkles, FloatingHearts } from '@/components/effects';
import { useScrollReveal } from '@/hooks/useScrollReveal';
export function SectionShell({ id, children, className = '', background, petals = false, sparkles = false, hearts = false, reveal = true, }) {
    const ref = useScrollReveal({ y: 60, duration: 1.1 });
    return (<section id={id} className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-24 sm:px-8">
      {background}
      {petals && <Petals count={14}/>}
      {sparkles && <Sparkles count={26}/>}
      {hearts && <FloatingHearts count={10}/>}
      <div ref={reveal ? ref : undefined} className={`relative z-10 mx-auto w-full max-w-6xl ${reveal ? 'opacity-0' : ''} ${className}`}>
        {children}
      </div>
    </section>);
}
