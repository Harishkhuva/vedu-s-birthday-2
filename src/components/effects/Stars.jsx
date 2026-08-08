import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
const NIGHT = { body: '#F8BBD0', glow: '#F7C8B0' };
export function Stars({ count = 80, className = '', color = 'pink' }) {
    const stars = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(0, 100),
        top: randomBetween(0, 100),
        size: randomBetween(1.5, 4),
        duration: randomBetween(2, 6),
        delay: randomBetween(0, 5),
        bright: Math.random() > 0.7,
    })), [count]);
    const c = color === 'night' ? NIGHT : { body: '#fff', glow: '#FADADD' };
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {stars.map((s) => (<div key={s.id} className="absolute rounded-full" style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                background: c.body,
                boxShadow: s.bright ? `0 0 8px 2px ${c.glow}` : `0 0 4px ${c.glow}`,
                animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}/>))}
    </div>);
}
