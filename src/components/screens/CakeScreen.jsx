import { useEffect, useRef, useState } from 'react';
import { SectionShell } from '@/components/ui/SectionShell';
import { getParticleApi } from '@/components/effects/ParticleCanvas';
import { scrollToId } from '@/hooks/useLenis';

export function CakeScreen({ onBirthdayStart }) {
  const [blown, setBlown] = useState(false);
  const birthdayMusic = useRef(null);

  function blow() {
    if (blown) return;

    // 🎵 Start birthday music
    // ⏹ Stop A Thousand Years
  if (onBirthdayStart) {
    onBirthdayStart();
  }
    if (!birthdayMusic.current) {
      birthdayMusic.current = new Audio('/music/Happy_birthday.mp3');
      birthdayMusic.current.volume = 0.8;
    }

    birthdayMusic.current.currentTime = 0;

    birthdayMusic.current
      .play()
      .catch((error) => {
        console.log('Birthday music could not start:', error);
      });

    setBlown(true);

    const api = getParticleApi();

    api?.confetti(
      window.innerWidth / 2,
      window.innerHeight / 2,
      180
    );

    setTimeout(
      () =>
        api?.hearts(
          window.innerWidth / 2,
          window.innerHeight * 0.45,
          40
        ),
      300
    );

    setTimeout(
      () =>
        api?.firework(
          window.innerWidth * 0.3,
          window.innerHeight * 0.35
        ),
      500
    );

    setTimeout(
      () =>
        api?.firework(
          window.innerWidth * 0.7,
          window.innerHeight * 0.4
        ),
      800
    );

    setTimeout(() => scrollToId('wish'), 2200);
  }

  return (
    <SectionShell
      id="cake"
      reveal={false}
      petals
      sparkles
      background={
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(180deg, #FFF5F7, #FADADD, #F8BBD0)' }}
        />
      }
    >
      <div className="mb-8 text-center">
        <p className="font-script text-2xl text-blush-700/80">make a wish</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-6xl">Your Cake</h2>
      </div>

      <div className="flex flex-col items-center gap-0">
        <BirthdayCake blown={blown} />
        <button
          onClick={blow}
          disabled={blown}
          className="btn-premium mt-10 rounded-full bg-gradient-to-r from-blush-600 to-rose-gold px-12 py-4 font-display text-xl text-white shadow-glow-rose disabled:opacity-60"
          data-cursor="hover"
        >
          {blown ? 'Wish made ✨' : 'Blow Candles'}
        </button>
        {blown && (
          <p
            className="mt-6 font-display text-2xl italic text-blush-700/80"
            style={{ animation: 'wishIn 1s ease forwards', opacity: 0 }}
          >
            now close your eyes and wish...
          </p>
        )}
      </div>
    </SectionShell>
  );
}

/* ─── Candle component ─── */
function Candle({ color, blown, delay }) {
  return (
    <div className="flex flex-col items-center" style={{ gap: 0 }}>
      {/* Flame */}
      <div className="relative flex flex-col items-center" style={{ height: 36 }}>
        {!blown ? (
          <div
            style={{
              width: 10,
              height: 22,
              borderRadius: '50% 50% 30% 30%',
              background: 'radial-gradient(ellipse at 50% 80%, #fff 0%, #FFE082 35%, #FF8A65 65%, #E91E63 100%)',
              boxShadow: '0 0 12px 5px rgba(255,210,80,0.7), 0 0 24px 8px rgba(255,150,60,0.4)',
              animation: `flicker 0.15s ease-in-out ${delay}s infinite alternate`,
              transformOrigin: 'bottom center',
            }}
          />
        ) : (
          <div
            style={{
              width: 4,
              height: 28,
              borderRadius: 4,
              background: 'linear-gradient(to top, rgba(160,160,160,0.6), transparent)',
              animation: 'smoke 1.5s ease-out forwards',
              transformOrigin: 'bottom center',
            }}
          />
        )}
      </div>
      {/* Stick */}
      <div
        style={{
          width: 10,
          height: 44,
          borderRadius: '3px 3px 2px 2px',
          background: `linear-gradient(180deg, #fff 0%, ${color} 30%, ${color} 100%)`,
          boxShadow: `inset -2px 0 4px rgba(0,0,0,0.12)`,
          position: 'relative',
        }}
      >
        {/* stripe */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 0,
            right: 0,
            height: 5,
            background: 'rgba(255,255,255,0.5)',
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 22,
            left: 0,
            right: 0,
            height: 5,
            background: 'rgba(255,255,255,0.5)',
            borderRadius: 2,
          }}
        />
        {/* wax drip at base of flame */}
        <div
          style={{
            position: 'absolute',
            top: -4,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 14,
            height: 8,
            borderRadius: '50% 50% 40% 40%',
            background: '#fff',
          }}
        />
      </div>
    </div>
  );
}

/* ─── Frosting drip ─── */
function Drip({ left, height, color }) {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: -height + 2,
        left,
        width: 14,
        height,
        background: color,
        borderRadius: '0 0 8px 8px',
      }}
    />
  );
}

/* ─── Sprinkle dot ─── */
function Sprinkle({ x, y, color, rot }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 6,
        height: 14,
        borderRadius: 3,
        background: color,
        transform: `rotate(${rot}deg)`,
        opacity: 0.85,
      }}
    />
  );
}

const SPRINKLE_COLORS = ['#E91E63', '#B76E79', '#F7C8B0', '#fff', '#F48FB1'];

/* ─── Main cake SVG ─── */
function BirthdayCake({ blown }) {
  const candles = [
    { color: '#F48FB1', delay: 0 },
    { color: '#E91E63', delay: 0.07 },
    { color: '#FADADD', delay: 0.14 },
    { color: '#B76E79', delay: 0.05 },
    { color: '#FFC0CB', delay: 0.11 },
  ];

  /* sprinkle positions per tier (left%, top%) */
  const sprinkles1 = [
    [12, 28, 20], [28, 18, -15], [42, 32, 35], [58, 22, -40], [72, 30, 10], [85, 16, 55],
  ];
  const sprinkles2 = [
    [8, 30, -20], [20, 20, 15], [34, 35, -35], [48, 25, 45], [60, 32, -10], [74, 18, 30], [88, 28, -50],
  ];
  const sprinkles3 = [
    [6, 35, 25], [18, 22, -30], [30, 38, 10], [42, 28, -45], [55, 40, 20], [67, 24, -15], [78, 36, 40], [90, 26, -25],
  ];

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {/* ── CANDLES row ── */}
      <div
        style={{
          display: 'flex',
          gap: 14,
          marginBottom: -2,
          zIndex: 10,
          position: 'relative',
        }}
      >
        {candles.map((c, i) => (
          <Candle key={i} color={c.color} blown={blown} delay={c.delay} />
        ))}
      </div>

      {/* ── TIER 1 (top, smallest) ── */}
      <Tier
        width={200}
        height={76}
        frostingTop="linear-gradient(90deg, #fff 0%, #FFD6E0 40%, #E91E63 70%, #F48FB1 100%)"
        frostingTopH={18}
        bodyGrad="linear-gradient(180deg, #fff5f7 0%, #FADADD 100%)"
        borderColor="#E91E63"
        drips={[
          { left: '8%', h: 16, color: '#E91E63' },
          { left: '24%', h: 22, color: '#F48FB1' },
          { left: '42%', h: 14, color: '#E91E63' },
          { left: '60%', h: 20, color: '#F48FB1' },
          { left: '76%', h: 18, color: '#E91E63' },
          { left: '88%', h: 12, color: '#F48FB1' },
        ]}
        shadow="0 8px 24px -6px rgba(233,30,99,0.35)"
        sprinkles={sprinkles1}
      />

      {/* ── TIER 2 (middle) ── */}
      <Tier
        width={290}
        height={92}
        frostingTop="linear-gradient(90deg, #F48FB1 0%, #fff 30%, #FADADD 60%, #E91E63 100%)"
        frostingTopH={20}
        bodyGrad="linear-gradient(180deg, #FADADD 0%, #F8BBD0 100%)"
        borderColor="#F48FB1"
        drips={[
          { left: '5%', h: 18, color: '#F48FB1' },
          { left: '18%', h: 26, color: '#E91E63' },
          { left: '32%', h: 16, color: '#F48FB1' },
          { left: '47%', h: 24, color: '#E91E63' },
          { left: '62%', h: 20, color: '#F48FB1' },
          { left: '75%', h: 28, color: '#E91E63' },
          { left: '88%', h: 15, color: '#F48FB1' },
        ]}
        shadow="0 10px 28px -6px rgba(233,30,99,0.3)"
        sprinkles={sprinkles2}
        decoration="heart"
      />

      {/* ── TIER 3 (base, largest) ── */}
      <Tier
        width={380}
        height={108}
        frostingTop="linear-gradient(90deg, #B76E79 0%, #F48FB1 25%, #fff 50%, #F48FB1 75%, #B76E79 100%)"
        frostingTopH={22}
        bodyGrad="linear-gradient(180deg, #F8BBD0 0%, #F48FB1 100%)"
        borderColor="#B76E79"
        drips={[
          { left: '4%', h: 22, color: '#B76E79' },
          { left: '14%', h: 30, color: '#E91E63' },
          { left: '25%', h: 18, color: '#B76E79' },
          { left: '36%', h: 28, color: '#E91E63' },
          { left: '48%', h: 22, color: '#B76E79' },
          { left: '59%', h: 32, color: '#E91E63' },
          { left: '70%', h: 20, color: '#B76E79' },
          { left: '81%', h: 26, color: '#E91E63' },
          { left: '91%', h: 16, color: '#B76E79' },
        ]}
        shadow="0 16px 40px -8px rgba(183,110,121,0.45)"
        sprinkles={sprinkles3}
        decoration="stars"
      />

      {/* plate */}
      <div
        style={{
          width: 420,
          maxWidth: '90vw',
          height: 20,
          background: 'linear-gradient(180deg, #fff 0%, #F8BBD0 100%)',
          borderRadius: '0 0 120px 120px',
          boxShadow: '0 18px 40px -10px rgba(233,30,99,0.4)',
          marginTop: -2,
        }}
      />

      <style>{`
        @keyframes flicker {
          0%   { transform: scaleX(1)   scaleY(1)   rotate(-2deg); }
          100% { transform: scaleX(0.9) scaleY(1.1) rotate(2deg); }
        }
        @keyframes smoke {
          0%   { opacity: 0.7; transform: translateY(0)   scaleX(1); }
          100% { opacity: 0;   transform: translateY(-30px) scaleX(2.5); }
        }
      `}</style>
    </div>
  );
}

function Tier({ width, height, frostingTop, frostingTopH, bodyGrad, borderColor, drips, shadow, sprinkles, decoration }) {
  return (
    <div
      style={{
        position: 'relative',
        width,
        maxWidth: '92vw',
        height,
        background: bodyGrad,
        borderRadius: '6px 6px 4px 4px',
        boxShadow: shadow,
        border: `1.5px solid ${borderColor}30`,
        overflow: 'visible',
        marginBottom: 0,
        flexShrink: 0,
      }}
    >
      {/* frosting top band */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: frostingTopH,
          background: frostingTop,
          borderRadius: '5px 5px 0 0',
        }}
      />

      {/* side highlight */}
      <div
        style={{
          position: 'absolute',
          top: frostingTopH,
          left: 0,
          width: '100%',
          height: 8,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.55), transparent)',
        }}
      />

      {/* right shadow for depth */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '18%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.07))',
          borderRadius: '0 4px 4px 0',
        }}
      />

      {/* bottom shadow line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: 'rgba(0,0,0,0.07)',
          borderRadius: '0 0 4px 4px',
        }}
      />

      {/* drips */}
      {drips.map((d, i) => (
        <Drip key={i} left={d.left} height={d.h} color={d.color} />
      ))}

      {/* sprinkles */}
      {sprinkles.map(([xPct, yPct, rot], i) => (
        <Sprinkle
          key={i}
          x={`${xPct}%`}
          y={yPct + frostingTopH}
          color={SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]}
          rot={rot}
        />
      ))}

      {/* decoration */}
      {decoration === 'heart' && (
        <svg
          style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)' }}
          width={32} height={28} viewBox="0 0 32 28"
        >
          <path
            d="M16 26 C10 20 2 14 2 8 C2 3 7 0 11 2 C13 3 15 5 16 7 C17 5 19 3 21 2 C25 0 30 3 30 8 C30 14 22 20 16 26Z"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            opacity="0.9"
          />
        </svg>
      )}
      {decoration === 'stars' && (
        <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, display: 'flex', justifyContent: 'space-around', padding: '0 10%' }}>
          {[0, 1, 2].map((i) => (
            <svg key={i} width={16} height={16} viewBox="0 0 24 24">
              <path
                d="M12 2l2.5 7H22l-6 4.5 2.5 7L12 17l-6.5 3.5 2.5-7L2 9h7.5z"
                fill="#fff"
                opacity="0.8"
              />
            </svg>
          ))}
        </div>
      )}
    </div>
  );
}
