import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
/**
 * Soft background music. Never autoplays — only plays after `start` becomes true
 * (triggered by the Enter button). Floats a control so audio can be toggled later.
 * Replace `src` in App.tsx to change the track.
 */
export function MusicControl({ src, start }) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    useEffect(() => {
        const a = audioRef.current;
        if (!a)
            return;
        a.volume = 0;
        a.loop = true;
    }, []);
    useEffect(() => {
        const a = audioRef.current;
        if (!a || !start)
            return;
        a.play()
            .then(() => {
            setPlaying(true);
            fadeTo(a, 0.4, 2000);
        })
            .catch(() => setPlaying(false));
    }, [start]);
    function toggle() {
        const a = audioRef.current;
        if (!a)
            return;
        if (playing) {
            fadeTo(a, 0, 600).then(() => {
                a.pause();
                setPlaying(false);
            });
        }
        else {
            a.play().then(() => {
                setPlaying(true);
                fadeTo(a, 0.4, 1200);
            });
        }
    }
    return (<>
      <audio ref={audioRef} src={src} preload="auto"/>
      {start && (<button onClick={toggle} className="btn-premium fixed bottom-5 right-5 z-[150] grid h-12 w-12 place-items-center rounded-full glass text-blush-700 shadow-glow-rose" aria-label={playing ? 'Mute music' : 'Play music'} data-cursor="hover">
          {playing ? <Volume2 className="h-5 w-5"/> : <VolumeX className="h-5 w-5"/>}
        </button>)}
    </>);
}
function fadeTo(audio, target, ms) {
    return new Promise((resolve) => {
        const startV = audio.volume;
        const t0 = performance.now();
        function step(now) {
            const p = Math.min(1, (now - t0) / ms);
            audio.volume = startV + (target - startV) * p;
            if (p < 1)
                requestAnimationFrame(step);
            else
                resolve();
        }
        requestAnimationFrame(step);
    });
}
