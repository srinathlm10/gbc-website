import { Route, Routes } from 'react-router-dom';

import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Toaster } from '@/components/ui/toaster';
import About from '@/pages/About';
import Archive from '@/pages/Archive';
import ArchiveDetail from '@/pages/ArchiveDetail';
import Contact from '@/pages/Contact';
import EventDetail from '@/pages/EventDetail';
import Events from '@/pages/Events';
import ExecutiveBoard from '@/pages/ExecutiveBoard';
import Gallery from '@/pages/Gallery';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Sponsors from '@/pages/Sponsors';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventDetail />} />

          {/*
            ORDER MATTERS. /archive/gallery is declared before /archive/:slug so
            the dynamic segment does not swallow it and try to look up an event
            with the slug 'gallery'.
          */}
          <Route path="/archive" element={<Archive />} />
          <Route path="/archive/gallery" element={<Gallery />} />
          <Route path="/archive/:slug" element={<ArchiveDetail />} />

          <Route path="/executive-board" element={<ExecutiveBoard />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}
