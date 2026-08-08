import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
const PETAL_SVG = '<svg width="100%" height="100%" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M12 2C7 6 4 10 4 14c0 4 3 8 8 8s8-4 8-8c0-4-3-8-8-12z" fill="URL(#pg)"/>' +
    '<defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#FADADD"/><stop offset="1" stop-color="#F48FB1"/>' +
    '</linearGradient></defs></svg>';
export function Petals({ count = 18, className = '' }) {
    const petals = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(0, 100),
        size: randomBetween(12, 26),
        duration: randomBetween(8, 16),
        delay: randomBetween(0, 12),
        drift: randomBetween(-120, 140),
        opacity: randomBetween(0.5, 0.95),
    })), [count]);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p) => (<div key={p.id} className="petal" style={{
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                // @ts-expect-error custom prop
                '--drift': `${p.drift}px`,
            }} dangerouslySetInnerHTML={{ __html: PETAL_SVG }}/>))}
    </div>);
}
