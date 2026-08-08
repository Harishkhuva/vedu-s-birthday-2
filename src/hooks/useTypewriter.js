import { useEffect, useRef, useState } from 'react';

export function useTypewriter(
  lines,
  {
    typeSpeed = 75,
    lineDelay = 500,
    startDelay = 300,
    loop = false,
    loopPause = 3000,
    onProgress,
  } = {}
) {
  const [display, setDisplay] = useState([]);
  const [done, setDone] = useState(false);

  const timers = useRef([]);

  useEffect(() => {
    let cancelled = false;

    setDisplay([]);
    setDone(false);

    // Clear previous timers
    timers.current.forEach(clearTimeout);
    timers.current = [];

    let current = [];
    let lineIdx = 0;
    let charIdx = 0;

    function scheduleNext(delay, fn) {
      const timer = window.setTimeout(() => {
        if (!cancelled) {
          fn();
        }
      }, delay);

      timers.current.push(timer);
    }

    function finishLine() {
      if (cancelled) return;

      // Keep the completed line
      setDisplay([...current]);

      // Make sure progress reaches 100% for this Typewriter
      if (onProgress) {
        onProgress(100);
      }

      lineIdx += 1;
      charIdx = 0;

      if (lineIdx < lines.length) {
        scheduleNext(lineDelay, typeChar);
      } else {
        setDone(true);

        if (loop) {
          scheduleNext(loopPause, () => {
            if (cancelled) return;

            current = [];
            lineIdx = 0;
            charIdx = 0;

            setDisplay([]);
            setDone(false);

            if (onProgress) {
              onProgress(0);
            }

            typeChar();
          });
        }
      }
    }

    function typeChar() {
      if (cancelled) return;

      const line = lines[lineIdx];

      if (!line) return;

      if (charIdx <= line.length) {

        current = [
          ...current.slice(0, lineIdx),
          line.slice(0, charIdx),
        ];

        setDisplay([...current]);

        // Calculate progress of current line
        const localProgress =
          line.length === 0
            ? 100
            : (charIdx / line.length) * 100;

        if (onProgress) {
          onProgress(localProgress);
        }

        charIdx += 1;

        scheduleNext(
          typeSpeed + Math.random() * 25,
          typeChar
        );

      } else {
        finishLine();
      }
    }

    scheduleNext(startDelay, typeChar);

    return () => {
      cancelled = true;

      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

  }, [
    lines.join('\u0001'),
    typeSpeed,
    lineDelay,
    startDelay,
    loop,
    loopPause,
  ]);

  return {
    display,
    done,
  };
}