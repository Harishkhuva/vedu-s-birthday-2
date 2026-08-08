import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
export function Sparkles({ count = 30, className = '' }) {
    const sparkles = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(0, 100),
        top: randomBetween(0, 100),
        size: randomBetween(3, 8),
        duration: randomBetween(2, 5),
        delay: randomBetween(0, 4),
    })), [count]);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {sparkles.map((s) => (<div key={s.id} className="absolute rounded-full" style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                background: 'radial-gradient(circle, #fff 0%, #F7C8B0 40%, transparent 70%)',
                boxShadow: '0 0 8px 2px rgba(247,200,176,0.8)',
                animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}/>))}
    </div>);
}
