import { useMemo } from 'react';
/**
 * Soft aurora ribbons built from layered blurred gradient blobs.
 */
export function Aurora({ className = '' }) {
    const layers = useMemo(() => [
        { color: 'rgba(250, 218, 221, 0.7)', x: '0%', y: '0%', size: 60, delay: 0 },
        { color: 'rgba(248, 187, 208, 0.6)', x: '40%', y: '10%', size: 55, delay: 2 },
        { color: 'rgba(255, 192, 203, 0.5)', x: '20%', y: '40%', size: 70, delay: 4 },
        { color: 'rgba(183, 110, 121, 0.35)', x: '60%', y: '30%', size: 50, delay: 1 },
        { color: 'rgba(247, 231, 206, 0.45)', x: '30%', y: '60%', size: 45, delay: 3 },
    ], []);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {layers.map((l, i) => (<div key={i} className="aurora-layer" style={{
                left: l.x,
                top: l.y,
                width: `${l.size}%`,
                height: `${l.size}%`,
                background: `radial-gradient(circle at 50% 50%, ${l.color}, transparent 70%)`,
                animation: `auroraShift 14s ease-in-out ${l.delay}s infinite`,
            }}/>))}
    </div>);
}
