import { useEffect, useRef } from 'react';
import { useTypewriter } from '@/hooks/useTypewriter';

export function Typewriter({
  lines,
  className = '',
  typeSpeed = 75,
  lineDelay = 500,
  startDelay = 300,
  loop = false,
  loopPause = 3000,
  onDone,
  onProgress,
  showCaret = true,
}) {
  const { display, done } = useTypewriter(lines, {
    typeSpeed,
    lineDelay,
    startDelay,
    loop,
    loopPause,
    onProgress,
  });

  // Prevent onDone from firing multiple times
  const hasCalledDone = useRef(false);

  useEffect(() => {
    if (done && onDone && !hasCalledDone.current) {
      hasCalledDone.current = true;
      onDone();
    }

    if (!done) {
      hasCalledDone.current = false;
    }
  }, [done, onDone]);

  return (
    <>
      {display.map((line, i) => {
        const isLast = i === display.length - 1;

        return (
          <p
            key={i}
            className={`whitespace-pre-wrap ${className} ${
              isLast && showCaret && !done
                ? 'tw-caret'
                : ''
            }`}
          >
            {line}
          </p>
        );
      })}
    </>
  );
}