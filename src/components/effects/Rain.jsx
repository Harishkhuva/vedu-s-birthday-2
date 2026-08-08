import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
export function Rain({ count = 60, className = '' }) {
    const drops = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(0, 100),
        duration: randomBetween(0.8, 1.8),
        delay: randomBetween(0, 2),
        height: randomBetween(60, 120),
        opacity: randomBetween(0.3, 0.7),
    })), [count]);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {drops.map((d) => (<div key={d.id} className="raindrop" style={{
                left: `${d.left}%`,
                height: `${d.height}px`,
                opacity: d.opacity,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
            }}/>))}
    </div>);
}
