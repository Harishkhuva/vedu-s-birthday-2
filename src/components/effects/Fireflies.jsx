import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
export function Fireflies({ count = 30, className = '' }) {
    const flies = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(0, 100),
        top: randomBetween(10, 90),
        size: randomBetween(3, 7),
        duration: randomBetween(4, 9),
        delay: randomBetween(0, 6),
    })), [count]);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {flies.map((f) => (<div key={f.id} className="firefly" style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
            }}/>))}
    </div>);
}
