import { useState } from 'react';
import { SectionShell } from '@/components/ui/SectionShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { Heart, Lock, X, Mic, FileText, Video, Image as ImageIcon } from 'lucide-react';
import { SECRET_PASSWORD } from '@/lib/constants';
export function VaultScreen() {
    const [status, setStatus] = useState('idle');
    const [input, setInput] = useState('');
    function check(e) {
        e.preventDefault();
        if (input.trim().toLowerCase() === SECRET_PASSWORD) {
            setStatus('open');
        }
        else {
            setStatus('error');
        }
    }
    return (<SectionShell id="vault" reveal={false} petals sparkles background={<div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #FFF5F7, #F8BBD0, #FADADD)' }}/>}>
      <div className="mb-10 text-center">
        <p className="font-script text-2xl text-blush-700/80">something hidden</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-6xl">A Secret Memory Vault</h2>
      </div>

      {/* hidden heart trigger */}
      <div className="flex justify-center">
        {status === 'idle' ? (<button onClick={() => setStatus('prompt')} className="relative grid h-16 w-16 place-items-center rounded-full transition-transform hover:scale-110" data-cursor="hover" aria-label="Open secret vault" title="psst... only you know this">
            <Heart className="h-6 w-6 fill-blush-300/60 text-blush-300/60" style={{ animation: 'pulseGlow 3s ease-in-out infinite' }}/>
          </button>) : status === 'open' ? (<VaultContents onClose={() => setStatus('idle')}/>) : (<PasswordPrompt input={input} setInput={setInput} onSubmit={check} onClose={() => setStatus('idle')} error={status === 'error'}/>)}
      </div>

      {status === 'idle' && (<p className="mt-6 text-center text-sm text-blush-700/50">
          a faint heart, barely visible — only she would notice
        </p>)}
    </SectionShell>);
}
function PasswordPrompt({ input, setInput, onSubmit, onClose, error, }) {
    return (<GlassCard glow className="relative mx-auto w-full max-w-md px-8 py-10 text-center">
      <button onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-blush-700/70 hover:bg-white/40" aria-label="Close">
        <X className="h-4 w-4"/>
      </button>
      <Lock className="mx-auto h-8 w-8 text-blush-600"/>
      <p className="mt-4 font-display text-2xl text-blush-700">A little secret</p>
      <p className="mt-2 text-sm text-blush-700/70">
        Only she knows the password.
      </p>
      <form onSubmit={onSubmit} className="mt-6">
        <input type="password" value={input} autoFocus onChange={(e) => setInput(e.target.value)} placeholder="enter the word..." className="w-full rounded-full border border-blush-300/60 bg-white/70 px-5 py-3 text-center text-blush-700 outline-none transition focus:border-blush-600 focus:ring-2 focus:ring-blush-300" data-cursor="hover"/>
        {error && (<p className="mt-3 text-sm text-rose-600">Hmm, that&rsquo;s not it. Try again.</p>)}
        <button type="submit" className="btn-premium mt-5 w-full rounded-full bg-gradient-to-r from-blush-600 to-rose-gold py-3 text-white shadow-glow-rose" data-cursor="hover">
          Unlock
        </button>
      </form>
    </GlassCard>);
}
function VaultContents({ onClose }) {
    const items = [
        { icon: ImageIcon, label: 'Private Photos', note: 'just for you' },
        { icon: Mic, label: 'Voice Note', note: 'press play when alone' },
        { icon: FileText, label: 'Handwritten Letter', note: 'written by hand' },
        { icon: Video, label: 'A Small Video', note: 'made for this day' },
    ];
    return (<div className="w-full max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="font-display text-2xl text-blush-700">You found it.</p>
        <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full text-blush-700/70 hover:bg-white/40" aria-label="Close vault">
          <X className="h-4 w-4"/>
        </button>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <GlassCard className="p-4">
          <PhotoPlaceholder ratio="portrait" subtle caption="us, unposed"/>
        </GlassCard>
        <div className="grid grid-cols-1 gap-6">
          {items.slice(1).map((it) => (<GlassCard key={it.label} className="flex items-center gap-4 p-5">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-blush-100 text-blush-600">
                <it.icon className="h-6 w-6"/>
              </div>
              <div>
                <p className="font-display text-lg text-blush-700">{it.label}</p>
                <p className="text-sm text-blush-700/60">{it.note}</p>
              </div>
            </GlassCard>))}
        </div>
      </div>
      <p className="mt-6 text-center font-script text-lg text-blush-700/70">
        these stay between us
      </p>
    </div>);
}
