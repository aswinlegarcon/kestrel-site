import type { CSSProperties } from 'react';
import { cn } from '../../lib/cn';

const KEYS: { label: string; cls: string; delay: string; rotate: number; glow?: 'violet' | 'cyan' }[] = [
  { label: '⌘', cls: 'left-[6%] top-[24%]', delay: '0s', rotate: -12, glow: 'violet' },
  { label: 'K', cls: 'left-[13%] top-[52%]', delay: '-2.2s', rotate: 9 },
  { label: '↵', cls: 'left-[4%] top-[74%]', delay: '-4.1s', rotate: -6 },
  { label: 'esc', cls: 'right-[7%] top-[20%]', delay: '-1.3s', rotate: 10 },
  { label: '⇥', cls: 'right-[14%] top-[50%]', delay: '-3.4s', rotate: -8, glow: 'cyan' },
  { label: '/', cls: 'right-[5%] top-[72%]', delay: '-5.2s', rotate: 7 },
];

/**
 * The hero's atmosphere, in CSS only: two drifting aurora lights, a perspective grid
 * floor that scrolls toward the viewer, floating keycaps and a film of noise. This
 * stands in for the heavy canvas/3D artwork that launcher sites often use.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* aurora */}
      <div className="absolute left-1/2 top-[-18%] h-[560px] w-[980px] -translate-x-[58%] animate-drift rounded-full bg-violet-500/30 blur-[120px]" />
      <div className="absolute left-1/2 top-[2%] h-[420px] w-[640px] translate-x-[4%] animate-drift rounded-full bg-cyan-400/[0.14] blur-[120px] [animation-delay:-9s]" />
      <div className="absolute left-1/2 top-[46%] h-[380px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]" />

      {/* flat grid behind the headline */}
      <div className="bg-grid mask-radial absolute inset-x-0 top-0 h-[70%]" />

      {/* perspective floor */}
      <div className="absolute inset-x-[-30%] bottom-[-6%] h-[52%] [perspective:900px]">
        <div
          className="bg-grid absolute inset-0 origin-bottom animate-grid-pan [mask-image:linear-gradient(to_top,#000_5%,transparent_78%)] [transform:rotateX(64deg)]"
          style={{ backgroundSize: '56px 56px' }}
        />
        <div className="absolute inset-x-[30%] bottom-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />
      </div>

      {/* floating keycaps */}
      <div className="absolute inset-0 hidden xl:block">
        {KEYS.map((k) => (
          <span
            key={k.label}
            className={cn('absolute animate-float', k.cls)}
            style={{ animationDelay: k.delay, animationDuration: '8s' } as CSSProperties}
          >
            <span
              className={cn(
                'grid size-14 place-items-center rounded-lg bg-gradient-to-b from-ink-600 to-ink-700 text-fg-muted shadow-key xl:size-16',
                /^[^\w\s]$/u.test(k.label) ? 'font-sans text-xl xl:text-2xl' : 'font-mono text-base xl:text-lg',
                k.glow === 'violet' &&
                  'text-white [box-shadow:inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_1px_rgba(124,92,255,0.6),0_3px_0_#050508,0_0_36px_-2px_rgba(124,92,255,0.8)]',
                k.glow === 'cyan' &&
                  'text-white [box-shadow:inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_1px_rgba(46,230,214,0.5),0_3px_0_#050508,0_0_36px_-2px_rgba(46,230,214,0.6)]',
              )}
              style={{ transform: `rotate(${k.rotate}deg)`, opacity: 0.85 }}
            >
              {k.label}
            </span>
          </span>
        ))}
      </div>

      <div className="bg-noise absolute inset-0" />
      {/* fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-900" />
    </div>
  );
}
