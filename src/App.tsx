import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import { RouteFallback } from '@/components/RouteFallback';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Toaster } from '@/components/ui/toaster';
import Home from '@/pages/Home';

/*
 * CODE SPLITTING
 *
 * Every route below is fetched on demand rather than bundled into the initial
 * download. Someone who lands on the homepage from an Instagram link no longer
 * pays for the contact form's validation library, the gallery lightbox or the
 * archive filtering before anything appears on screen.
 *
 * HOME IS DELIBERATELY NOT LAZY. It is imported normally above, because it is
 * where most visitors land. Making it lazy would add a second network round
 * trip to the most common entry point: fetch the app shell, then fetch the
 * homepage. Splitting the page nobody has to wait for is not a saving.
 *
 * The rest are lazy. Each becomes its own file at build time, requested the
 * first time somebody routes to it, then cached by the browser.
 */
const About = lazy(() => import('@/pages/About'));
const Archive = lazy(() => import('@/pages/Archive'));
const ArchiveDetail = lazy(() => import('@/pages/ArchiveDetail'));
const Contact = lazy(() => import('@/pages/Contact'));
const EventDetail = lazy(() => import('@/pages/EventDetail'));
const Events = lazy(() => import('@/pages/Events'));
const ExecutiveBoard = lazy(() => import('@/pages/ExecutiveBoard'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Sponsors = lazy(() => import('@/pages/Sponsors'));

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        {/*
          One Suspense boundary around the whole route table. The navbar and
          footer sit outside it, so they stay on screen while a page chunk
          loads and only the content area swaps.

          The error boundary sits outside Suspense so it also catches a chunk
          that never arrives, not just one that renders badly. Without it a
          failed chunk fetch unmounts the entire app and the site goes blank.
          See RouteErrorBoundary for why that is a realistic case here.
        */}
        <RouteErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />

              <Route path="/events" element={<Events />} />
              <Route path="/events/:slug" element={<EventDetail />} />

              {/*
                ORDER MATTERS. /archive/gallery is declared before
                /archive/:slug so the dynamic segment does not swallow it and
                try to look up an event with the slug 'gallery'.
              */}
              <Route path="/archive" element={<Archive />} />
              <Route path="/archive/gallery" element={<Gallery />} />
              <Route path="/archive/:slug" element={<ArchiveDetail />} />

              <Route path="/executive-board" element={<ExecutiveBoard />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/contact" element={<Contact />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}
