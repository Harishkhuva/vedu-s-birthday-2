import { ImageIcon } from 'lucide-react';
const RATIO = {
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    cinematic: 'aspect-[21/9]',
};
/**
 * Elegant photo placeholder. Replace `src` later by swapping for a real <img/>.
 * Kept deliberately decorative so you can drop in real photos without layout shift.
 */
export function PhotoPlaceholder({ caption, className = '', ratio = 'portrait', onClick, subtle = false, }) {
    return (<button type="button" onClick={onClick} className={`group relative block w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blush-50 via-blush-100 to-blush-300 text-left ${RATIO[ratio]} ${className}`} style={{
            boxShadow: subtle ? 'none' : '0 14px 40px -12px rgba(233,30,99,0.25)',
        }}>
      {/* shimmer wash */}
      <span className="shimmer pointer-events-none absolute inset-0 opacity-60" aria-hidden/>
      {/* faint frame */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/60" aria-hidden/>
      {/* icon */}
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <ImageIcon className="h-8 w-8 text-blush-600/50 transition-transform duration-500 group-hover:scale-110"/>
        <span className="text-[11px] uppercase tracking-[0.25em] text-blush-600/50">photo</span>
      </span>
      {caption && (<span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white/70 to-transparent px-4 py-3 text-center font-script text-lg text-blush-700">
          {caption}
        </span>)}
    </button>);
}
