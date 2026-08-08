import { useEffect } from 'react';
import Lenis from 'lenis';
let lenisInstance = null;
export function useLenis() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        lenisInstance = lenis;
        let rafId = 0;
        function raf(time) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            lenisInstance = null;
        };
    }, []);
}
export function getLenis() {
    return lenisInstance;
}
export function scrollToTop(animate = true) {
    lenisInstance?.scrollTo(0, { immediate: !animate });
}
export function scrollToId(id) {
    const el = document.getElementById(id);
    if (el)
        lenisInstance?.scrollTo(el, { offset: 0 });
}
