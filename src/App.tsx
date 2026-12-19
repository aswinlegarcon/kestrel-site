import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { EASE } from './components/ui/Motion';
import Home from './pages/Home';

const Extensions = lazy(() => import('./pages/Extensions'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Teams = lazy(() => import('./pages/Teams'));
const AI = lazy(() => import('./pages/AI'));
const Changelog = lazy(() => import('./pages/Changelog'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Manifesto = lazy(() => import('./pages/Manifesto'));
const Download = lazy(() => import('./pages/Download'));
const Docs = lazy(() => import('./pages/Docs'));
const About = lazy(() => import('./pages/About'));
const Legal = lazy(() => import('./pages/Legal'));
const Styleguide = lazy(() => import('./pages/Styleguide'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Scroll to the top on navigation, or to the hash target when there is one. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // wait a frame (two on a fresh page) so lazy content has mounted
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 80);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const { pathname } = useLocation();
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[200] -translate-y-20 rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[80vh]" />}>
          <m.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <Outlet />
          </m.div>
        </Suspense>
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Routes>
            <Route element={<Shell />}>
              <Route index element={<Home />} />
              <Route path="extensions" element={<Extensions />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="teams" element={<Teams />} />
              <Route path="ai" element={<AI />} />
              <Route path="pro" element={<Navigate to="/pricing" replace />} />
              <Route path="changelog" element={<Changelog />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogPost />} />
              <Route path="manifesto" element={<Manifesto />} />
              <Route path="download" element={<Download />} />
              <Route path="docs" element={<Docs />} />
              <Route path="about" element={<About />} />
              <Route path="legal/privacy" element={<Legal doc="privacy" />} />
              <Route path="legal/terms" element={<Legal doc="terms" />} />
              <Route path="privacy" element={<Navigate to="/legal/privacy" replace />} />
              <Route path="terms" element={<Navigate to="/legal/terms" replace />} />
              <Route path="styleguide" element={<Styleguide />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}
