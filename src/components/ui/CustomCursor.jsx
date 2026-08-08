import { useEffect, useRef } from 'react';
export function CustomCursor() {
    const dot = useRef(null);
    const ring = useRef(null);
    useEffect(() => {
        if (window.matchMedia('(max-width: 768px)').matches)
            return;
        let rx = 0;
        let ry = 0;
        let dx = 0;
        let dy = 0;
        let raf = 0;
        function onMove(e) {
            dx = e.clientX;
            dy = e.clientY;
            if (dot.current) {
                dot.current.style.left = `${dx}px`;
                dot.current.style.top = `${dy}px`;
            }
        }
        function onOver(e) {
            const t = e.target;
            const hover = t.closest('a, button, [data-cursor="hover"]');
            ring.current?.classList.toggle('hovering', !!hover);
        }
        function loop() {
            rx += (dx - rx) * 0.18;
            ry += (dy - ry) * 0.18;
            if (ring.current) {
                ring.current.style.left = `${rx}px`;
                ring.current.style.top = `${ry}px`;
            }
            raf = requestAnimationFrame(loop);
        }
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseover', onOver);
        raf = requestAnimationFrame(loop);
        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseover', onOver);
            cancelAnimationFrame(raf);
        };
    }, []);
    return (<>
      <div ref={dot} className="cursor-dot hidden md:block" aria-hidden/>
      <div ref={ring} className="cursor-ring hidden md:block" aria-hidden/>
    </>);
}
