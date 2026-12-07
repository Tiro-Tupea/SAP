import { useEffect, useState } from 'react';
import { Header } from './components/header/Header';
import { Hero } from './components/blockMain/Hero';
import { Approach } from './components/blockMain/Approach';
import { Work } from './components/blockMain/Work';
import { Services } from './components/blockMain/Services';
import { LetsTalk } from './components/blockMain/LetsTalk';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/footer/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('sap-theme');
      if (saved === 'dark' || saved === 'light') return saved === 'dark';
    } catch { /* Use the device preference when storage is unavailable. */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  useEffect(() => {
    try { localStorage.setItem('sap-theme', darkMode ? 'dark' : 'light'); }
    catch { /* The toggle still works for this session. */ }
  }, [darkMode]);
  const [pageHash, setPageHash] = useState(() => window.location.hash);
  const contactPage = pageHash === '#contact' || pageHash === '#estimate';
  useEffect(() => {
    function navigate() {
      const hash = window.location.hash;
      const isContact = hash === '#contact' || hash === '#estimate';
      setPageHash(hash);
      requestAnimationFrame(() => {
        if (isContact || !window.location.hash) window.scrollTo(0, 0);
        else document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        if (isContact) document.getElementById('contact-heading')?.focus({ preventScroll: true });
      });
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  return (
    <div data-theme={darkMode ? 'dark' : 'light'} className="site-shell">
      <Header key={pageHash} darkMode={darkMode} onToggleTheme={() => setDarkMode(value => !value)} pageHash={pageHash} />
      {contactPage && <Contact key={pageHash} estimate={pageHash === '#estimate'} />}
        <main hidden={contactPage}>
          <Hero />
          <Approach />
          <Work />
          <Services />
          <LetsTalk />
        </main>
      <Footer />
    </div>
  );
}
