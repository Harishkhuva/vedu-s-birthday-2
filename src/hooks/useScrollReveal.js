import { useEffect, useRef } from 'react';
import gsap from 'gsap';
export function useScrollReveal(options = {}) {
    const ref = useRef(null);
    const { y = 50, delay = 0, duration = 1, once = true } = options;
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const ctx = gsap.context(() => {
            gsap.fromTo(el, { autoAlpha: 0, y }, {
                autoAlpha: 1,
                y: 0,
                duration,
                delay,
                ease: 'power3.out',
                scrollTrigger: undefined,
            });
        }, el);
        return () => ctx.revert();
    }, [y, delay, duration, once]);
    return ref;
}
