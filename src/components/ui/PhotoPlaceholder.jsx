import { ImageIcon } from 'lucide-react';

const RATIO = {
  square: 'aspect-square',
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  cinematic: 'aspect-[21/9]',
};

export function PhotoPlaceholder({
  src,
  caption,
  className = '',
  ratio = 'portrait',
  onClick,
  subtle = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blush-50 via-blush-100 to-blush-300 text-left ${RATIO[ratio]} ${className}`}
      style={{
        boxShadow: subtle
          ? 'none'
          : '0 14px 40px -12px rgba(233,30,99,0.25)',
      }}
    >
      {src ? (
        <img
          src={src}
          alt={caption || 'Memory'}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <>
          {/* Shimmer wash */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.7) 50%, transparent 80%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 3s linear infinite',
            }}
          />

          {/* Faint frame */}
          <div className="absolute inset-3 rounded-xl border border-white/60" />

          {/* Placeholder icon */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-blush-500">
            <ImageIcon size={32} strokeWidth={1.5} />

            <span className="mt-2 text-[10px] uppercase tracking-[0.35em]">
              photo
            </span>
          </div>
        </>
      )}

      {/* Caption overlay */}
      {caption && src && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent px-4 pb-4 pt-10">
          <p className="font-script text-lg text-white">
            {caption}
          </p>
        </div>
      )}
    </button>
  );
}