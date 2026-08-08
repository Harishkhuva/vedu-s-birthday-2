import { SectionShell } from '@/components/ui/SectionShell';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
const MEMORIES = [
    {
        title: 'The First Hello',
        description: 'A small moment that quietly rearranged everything that came after.',
        date: '— a while ago —',
        ratio: 'portrait',
    },
    {
        title: 'The Day We Laughed Too Much',
        description: 'The kind of laughter that hurts your cheeks and resets the whole day.',
        date: '— sometime later —',
        ratio: 'landscape',
    },
    {
        title: 'A Quiet Afternoon',
        description: 'Nothing happened, and somehow that was everything.',
        date: '— one ordinary day —',
        ratio: 'square',
    },
    {
        title: 'The Long Conversation',
        description: 'Hours that felt like minutes, and words that stayed.',
        date: '— late one night —',
        ratio: 'portrait',
    },
    {
        title: 'Where We Wandered',
        description: 'Somewhere beautiful, but mostly just somewhere together.',
        date: '— a season ago —',
        ratio: 'landscape',
    },
];
export function TimelineScreen() {
    return (<SectionShell id="timeline" petals reveal={false}>
      <div className="mb-16 text-center">
        <p className="font-script text-2xl text-blush-700/80">our timeline</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-6xl">Moments Along the Way</h2>
      </div>

      <div className="relative mx-auto max-w-3xl">
        {/* vertical line */}
        <div className="absolute left-4 top-0 h-full w-px sm:left-1/2 sm:-translate-x-1/2" style={{ background: 'linear-gradient(#F8BBD0, #E91E63, #B76E79)' }}/>

        <div className="space-y-16">
          {MEMORIES.map((m, i) => {
            const left = i % 2 === 0;
            return (<TimelineNode key={i} memory={m} left={left} index={i}/>);
        })}
        </div>
      </div>
    </SectionShell>);
}
function TimelineNode({ memory, left, index }) {
    return (<div className="relative pl-12 sm:pl-0">
      {/* dot */}
      <div className="absolute left-4 top-6 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full bg-blush-600 shadow-glow-rose sm:left-1/2" style={{ animation: `pulseGlow 2.5s ease-in-out ${index * 0.3}s infinite` }}/>

      <div className={`sm:w-1/2 ${left ? 'sm:pr-12' : 'sm:ml-auto sm:pl-12'}`} ref={(el) => {
            if (!el)
                return;
            const obs = new IntersectionObserver(([e]) => {
                if (e.isIntersecting) {
                    el.style.transition = 'transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.9s ease';
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                    obs.disconnect();
                }
            }, { threshold: 0.2 });
            el.style.opacity = '0';
            el.style.transform = left ? 'translateX(-40px)' : 'translateX(40px)';
            obs.observe(el);
        }}>
        <div className="glass overflow-hidden rounded-3xl shadow-premium">
          <div className="p-3">
            <PhotoPlaceholder ratio={memory.ratio} subtle/>
          </div>
          <div className="px-6 pb-7 pt-2">
            <p className="text-xs uppercase tracking-[0.3em] text-blush-700/60">{memory.date}</p>
            <h3 className="mt-2 font-display text-2xl text-blush-700">{memory.title}</h3>
            <p className="mt-2 text-blush-700/75">{memory.description}</p>
          </div>
        </div>
      </div>
    </div>);
}
