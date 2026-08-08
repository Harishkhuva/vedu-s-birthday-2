import { useTypewriter } from '@/hooks/useTypewriter';
export function Typewriter({ lines, className = '', typeSpeed = 55, lineDelay = 700, startDelay = 300, loop = false, loopPause = 3000, onDone, showCaret = true, }) {
    const { display, done } = useTypewriter(lines, {
        typeSpeed,
        lineDelay,
        startDelay,
        loop,
        loopPause,
    });
    // fire onDone once
    if (done && onDone) {
        queueMicrotask(() => onDone());
    }
    return (<div className={className} aria-live="polite">
      {display.map((line, i) => {
            const isLast = i === display.length - 1;
            return (<p key={i} className={`whitespace-pre-wrap ${isLast && showCaret && !done ? 'tw-caret' : ''}`}>
            {line}
          </p>);
        })}
    </div>);
}
