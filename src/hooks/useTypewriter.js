import { useEffect, useRef, useState } from 'react';
export function useTypewriter(lines, { typeSpeed = 55, lineDelay = 700, startDelay = 300, loop = false, loopPause = 3000, } = {}) {
    const [display, setDisplay] = useState([]);
    const [done, setDone] = useState(false);
    const timers = useRef([]);
    useEffect(() => {
        setDisplay([]);
        setDone(false);
        timers.current.forEach(clearTimeout);
        timers.current = [];
        let current = [];
        let lineIdx = 0;
        let charIdx = 0;
        function scheduleNext(delay, fn) {
            const t = window.setTimeout(fn, delay);
            timers.current.push(t);
        }
        function finishLine() {
            current = [...current, lines[lineIdx]];
            setDisplay(current);
            lineIdx += 1;
            charIdx = 0;
            if (lineIdx < lines.length) {
                scheduleNext(lineDelay, typeChar);
            }
            else {
                setDone(true);
                if (loop) {
                    scheduleNext(loopPause, () => {
                        current = [];
                        lineIdx = 0;
                        charIdx = 0;
                        setDisplay([]);
                        setDone(false);
                        typeChar();
                    });
                }
            }
        }
        function typeChar() {
            const line = lines[lineIdx];
            if (charIdx <= line.length) {
                current = [...current.slice(0, lineIdx), line.slice(0, charIdx)];
                setDisplay([...current]);
                charIdx += 1;
                scheduleNext(typeSpeed + Math.random() * 30, typeChar);
            }
            else {
                finishLine();
            }
        }
        scheduleNext(startDelay, typeChar);
        return () => timers.current.forEach(clearTimeout);
    }, [lines.join('\u0001'), typeSpeed, lineDelay, startDelay, loop, loopPause]);
    return { display, done };
}
