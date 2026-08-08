import { useMemo } from 'react';
import { range, randomBetween } from '@/lib/utils';
function Butterfly({ color }) {
    return (<svg width="100%" height="100%" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <g>
        <path className="wing" d="M32 32 C 18 14, 6 16, 8 30 C 9 40, 20 42, 32 32 Z" fill={color} opacity="0.85"/>
        <path className="wing" d="M32 32 C 46 14, 58 16, 56 30 C 55 40, 44 42, 32 32 Z" fill={color} opacity="0.85" style={{ animationDelay: '0.12s' }}/>
        <path className="wing" d="M32 34 C 22 46, 14 54, 20 58 C 26 60, 32 50, 32 34 Z" fill={color} opacity="0.7" style={{ animationDelay: '0.05s' }}/>
        <path className="wing" d="M32 34 C 42 46, 50 54, 44 58 C 38 60, 32 50, 32 34 Z" fill={color} opacity="0.7" style={{ animationDelay: '0.17s' }}/>
        <rect x="31" y="26" width="2" height="18" rx="1" fill="#6b1f3a"/>
      </g>
    </svg>);
}
export function Butterflies({ count = 5, className = '' }) {
    const flies = useMemo(() => range(count).map((i) => ({
        id: i,
        left: randomBetween(5, 85),
        top: randomBetween(10, 70),
        size: randomBetween(28, 48),
        duration: randomBetween(10, 18),
        delay: randomBetween(0, 6),
        color: ['#F48FB1', '#F8BBD0', '#FADADD', '#E91E63', '#B76E79'][i % 5],
    })), [count]);
    return (<div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {flies.map((f) => (<div key={f.id} className="absolute" style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animation: `butterfly ${f.duration}s ease-in-out ${f.delay}s infinite`,
            }}>
          <Butterfly color={f.color}/>
        </div>))}
    </div>);
}
