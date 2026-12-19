import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { cn } from '../../lib/cn';
import { NAV_LINKS } from '../../lib/site';
import { modKey, useOS } from '../../lib/platform';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Kbd } from '../ui/Kbd';
import { Logo } from '../ui/Logo';
import { EASE } from '../ui/Motion';
import { openPalette } from '../CommandPalette';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const os = useOS();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer on navigation and on Escape; lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled || open
            ? 'border-white/[0.07] bg-ink-900/70 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-full max-w-wide items-center gap-6 px-5 md:px-8">
          <Link to="/" aria-label="Kestrel home" className="rounded-md">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    'relative inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors duration-150',
                    isActive ? 'text-fg' : 'text-fg-muted hover:bg-white/[0.05] hover:text-fg',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {'badge' in l && (
                      <span className="rounded-full bg-cyan-400/[0.14] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase leading-none tracking-wider text-cyan-300 ring-1 ring-inset ring-cyan-400/30">
                        {l.badge}
                      </span>
                    )}
                    {isActive && <span className="absolute inset-x-3 -bottom-[15px] h-px bg-brand" aria-hidden />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="hidden h-9 items-center gap-2.5 rounded-md bg-white/[0.04] pl-3 pr-2 text-[13px] text-fg-subtle shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] transition-colors hover:bg-white/[0.08] hover:text-fg-muted md:inline-flex"
            >
              <Icon name="search" size={14} />
              <span className="whitespace-nowrap pr-3">Jump to...</span>
              <span className="flex gap-0.5">
                <Kbd size="xs">{modKey(os)}</Kbd>
                <Kbd size="xs">K</Kbd>
              </span>
            </button>
            <Button to="/download" size="sm" icon="download" className="hidden h-9 sm:inline-flex">
              Download
            </Button>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-md text-fg-muted transition-colors hover:bg-white/[0.06] hover:text-fg lg:hidden"
            >
              <Icon name={open ? 'x' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* The drawer is a sibling of the header, not a child: the header's backdrop-filter
          would otherwise become the containing block for this fixed panel. */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink-900/[0.97] backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-5 pb-10 pt-4">
              {NAV_LINKS.map((l, i) => (
                <m.div
                  key={l.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: EASE, delay: 0.03 * i }}
                >
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between border-b border-white/[0.06] py-4 text-xl font-medium tracking-tight',
                        isActive ? 'text-violet-300' : 'text-fg',
                      )
                    }
                  >
                    {l.label}
                    <Icon name="chevronRight" size={18} className="text-fg-faint" />
                  </NavLink>
                </m.div>
              ))}
              <div className="mt-8 grid gap-3">
                <Button to="/download" size="lg" icon="download">
                  Download Kestrel
                </Button>
                <Button to="/manifesto" size="lg" variant="secondary">
                  Read the manifesto
                </Button>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
