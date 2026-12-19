import { PageHero } from '../components/sections/PageHero';
import { Button } from '../components/ui/Button';
import { GradientText } from '../components/ui/Layout';
import { useSeo } from '../lib/seo';

/** Placeholder until phase 3 replaces it with the full home page. */
export default function Home() {
  useSeo({
    title: 'Kestrel: the keyboard-driven command launcher for developers',
    description: 'Open apps, run scripts, search your clipboard and drive your tools from one bar.',
    path: '/',
  });
  return (
    <PageHero
      eyebrow="Foundation build"
      title={
        <>
          Hover. <GradientText>Then dive.</GradientText>
        </>
      }
      lead="The home page arrives in the next phase. The styleguide shows every token and component."
    >
      <Button to="/styleguide" arrow>
        Open the styleguide
      </Button>
    </PageHero>
  );
}
