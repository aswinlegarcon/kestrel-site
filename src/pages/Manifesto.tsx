import { m, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { CtaBand } from '../components/sections/CtaBand';
import { Container, GradientText } from '../components/ui/Layout';
import { LogoMark } from '../components/ui/Logo';
import { Reveal } from '../components/ui/Motion';
import { useSeo } from '../lib/seo';

/** A statement that is dim until it reaches the middle of the screen, then lights up. */
function Line({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <m.p
      initial={{ opacity: reduce ? 1 : 0.4 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: '-38% 0px -38% 0px' }}
      transition={{ duration: 0.5 }}
      className="text-[clamp(1.75rem,4.6vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-fg"
    >
      {children}
    </m.p>
  );
}

const PRINCIPLES = [
  {
    title: 'Speed is something you feel',
    text: 'Below thirty milliseconds a tool stops being a place you go and becomes a thing your hands do. We treat every millisecond above that as a bug.',
  },
  {
    title: 'The keyboard is the fastest pointer',
    text: 'Your fingers are already there. Anything that makes you reach for the mouse to do what you could have typed has made you slower.',
  },
  {
    title: 'Your machine, your data',
    text: 'A launcher sees everything. So the index, the clipboard and your habits stay on your disk, and what you type is never sent to us.',
  },
  {
    title: 'Open where it counts',
    text: 'Every extension in the Aviary is open source. The API is documented, stable and the same one we use ourselves.',
  },
  {
    title: 'Earn the habit',
    text: 'No streaks, no badges, no nagging. If Kestrel is not worth opening three hundred times a day, the fix is a better Kestrel.',
  },
  {
    title: 'Small team, long view',
    text: 'We are nineteen people and intend to stay small. The free plan is free forever because paying customers, not investors, fund the work.',
  },
];

export default function Manifesto() {
  useSeo({
    title: 'Manifesto',
    description:
      'Why we build Kestrel: the distance between a thought and the action should be one keystroke. Six principles we hold ourselves to.',
    path: '/manifesto',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-24 md:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-dots mask-radial absolute inset-0 opacity-60" />
          <div className="absolute left-1/2 top-[-10%] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[130px]" />
        </div>
        <Container>
          <Reveal>
            <p className="eyebrow mb-8">Manifesto</p>
            <h1 className="max-w-5xl text-[clamp(3rem,10.5vw,9rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
              Tools should <GradientText>disappear.</GradientText>
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 md:py-32">
        <Container className="max-w-[1000px] space-y-[18vh]">
          <Line>You have a thought. Then you spend forty seconds finding the place to act on it.</Line>
          <Line>A window. A tab. A menu. A search box that searches the wrong thing.</Line>
          <Line>By the time you arrive, the thought has cooled. Do that two hundred times a day and it is most of your day.</Line>
          <Line>
            We think the distance between meaning to do something and doing it should be <GradientText>one keystroke.</GradientText>
          </Line>
          <Line>Not a faster menu. No menu. You say what you want, and it happens, and you are already on to the next thing.</Line>
          <Line>That is what Kestrel is for. A kestrel hovers, perfectly still, and then it dives.</Line>
        </Container>
      </section>

      <section className="border-t border-white/[0.07] py-20 md:py-32">
        <Container>
          <Reveal>
            <p className="eyebrow mb-5">What we hold ourselves to</p>
            <h2 className="max-w-2xl text-h1">Six principles</h2>
          </Reveal>
          <ol className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 2) * 0.08} className="border-t border-white/[0.1] pt-7">
                <span className="font-mono text-sm text-violet-300">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-[28px]">{p.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-fg-muted">{p.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-24 flex items-center gap-4">
            <LogoMark size={44} />
            <div>
              <p className="text-base font-medium text-fg">The Kestrel team</p>
              <p className="text-sm text-fg-subtle">Nineteen people, four time zones, a great many keyboards.</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title={
          <>
            Hover. <GradientText>Then dive.</GradientText>
          </>
        }
        lead="The best argument for any of this is using it for a week."
        secondary={{ label: 'Meet the team', to: '/about' }}
      />
    </>
  );
}
