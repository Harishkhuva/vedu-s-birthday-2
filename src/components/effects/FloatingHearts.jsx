import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
/**
 * Ambient floating hearts in the background (decorative, not interactive).
 */
export function FloatingHearts({ count = 14, className = '', subtle = true }) {
    const hearts = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(0, 100),
        top: randomBetween(0, 100),
        size: randomBetween(12, 28),
        duration: randomBetween(6, 12),
        delay: randomBetween(0, 8),
        opacity: subtle ? randomBetween(0.12, 0.3) : randomBetween(0.4, 0.7),
    })), [count, subtle]);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {hearts.map((h) => (<div key={h.id} className="absolute" style={{
                left: `${h.left}%`,
                top: `${h.top}%`,
                width: `${h.size}px`,
                height: `${h.size}px`,
                opacity: h.opacity,
                animation: `floatSlow ${h.duration}s ease-in-out ${h.delay}s infinite`,
            }}>
          <svg viewBox="0 0 24 24" width="100%" height="100%">
            <path d="M12 21s-7-4.5-9.5-9C.8 8.6 2.5 5 6 5c2 0 3.3 1.2 4 2.3C10.7 6.2 12 5 14 5c3.5 0 5.2 3.6 3.5 7-2.5 4.5-9.5 9-9.5 9z" fill="#E91E63"/>
          </svg>
        </div>))}
    </div>);
}
