import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

function Arrow({ diagonal = false, className = '' }: { diagonal?: boolean; className?: string }) {
  return (
    <svg className={`h-5 w-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}

const projects = [
  { name: 'An exercise in atmosphere.', client: 'FORM / ANNUAL GATHERING', type: 'Brand experience', year: '2025', detail: 'An industrial space, completely reimagined. A striking interplay of light, sound, and architecture brought 600 guests together for an unforgettable evening.', image: '/images/stage-production.png' },
  { name: 'A different point of view.', client: 'OBJECT / COLLECTION LAUNCH', type: 'Product launch', year: '2025', detail: 'A pared-back spatial concept that let the collection speak. Intimate staging, considered details, and a seamless guest journey, from first invitation to final impression.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85' },
  { name: 'Together, by design.', client: 'ASSEMBLY / CULTURAL PROGRAMME', type: 'Live experience', year: '2024', detail: 'A meeting place for ideas and people. We shaped a multi-day programme of talks, installations, and shared experiences around one simple idea: connection.', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85' },
];

const services = [
  { title: 'Creative direction', text: 'The idea before the experience. We define the story, build the concept, and create a visual world that makes every touchpoint feel unmistakably yours.', tags: 'CONCEPT DEVELOPMENT / ART DIRECTION / EXPERIENCE STRATEGY' },
  { title: 'Event production', text: 'From the first technical drawing to the final cue. We bring the right people, partners, and precise planning together to make ambitious ideas happen.', tags: 'FULL-SERVICE PRODUCTION / TECHNICAL DIRECTION / SHOW MANAGEMENT' },
  { title: 'Spatial design', text: 'Spaces that change how people feel. We design considered environments, stages, and installations that turn a location into an experience.', tags: 'SET DESIGN / SCENOGRAPHY / LIGHTING & ENVIRONMENTS' },
  { title: 'Guest experience', text: 'Every detail, from arrival to the last goodbye. Thoughtful hospitality and effortless logistics let your guests focus on being in the moment.', tags: 'GUEST JOURNEY / HOSPITALITY / ON-SITE MANAGEMENT' },
];

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <svg viewBox="0 0 1200 600" role="img" aria-label={alt} className={`bg-stone-900 ${className}`}>
      <path d="M0 600 450 170h300l450 430" fill="#262626" />
      <path d="M450 170h300v220H450z" fill="#deddd6" />
      <path d="m200 0 250 600M1000 0 750 600M500 0v600M700 0v600" stroke="#777" />
    </svg>
  ) : <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}

const talkLinks = [
  { label: 'Contact', href: '#contact' },
  { label: 'Estimate', href: '#estimate' },
] as const;

function ContactPage({ estimate }: { estimate: boolean }) {
  const [status, setStatus] = useState('');
  const fieldStyle = 'mt-3 min-h-12 w-full rounded-none border-b border-primary/40 bg-transparent px-1 py-3 text-base text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary';

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const enquiry = Object.fromEntries(new FormData(form).entries());
    enquiry.type = 'contact';
    try {
      const stored = JSON.parse(localStorage.getItem('sap-enquiries') || '[]');
      const enquiries = Array.isArray(stored) ? stored : [];
      localStorage.setItem('sap-enquiries', JSON.stringify([
        ...enquiries, { ...enquiry, createdAt: new Date().toISOString() },
      ]));
      setStatus('Your enquiry is saved on this device. This preview does not send messages to SAP. Please email us to get in touch.');
      form.reset();
    } catch {
      setStatus('We couldn’t save your enquiry on this device. Please contact us by email instead.');
    }
  }

  return (
    <main id="contact">
      <section className="px-6 pt-10 pb-16 md:px-12 md:pt-14 md:pb-24 lg:px-16" aria-labelledby="contact-heading">
        <a href="#" className="inline-flex min-h-11 items-center gap-3 text-sm underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-primary">
          <span aria-hidden="true">←</span> Back to the studio
        </a>
        <div className="mt-10 border-b border-primary/25 pb-12 md:mt-14">
          <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.12em]">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" /> LET’S START A CONVERSATION
          </p>
          <h1 style={{ fontFamily: "\"Bebas Neue\"", borderWidth: "1px", borderColor: "var(--color-line)", borderStyle: "none", fontWeight: 400, boxShadow: "none", backdropFilter: "none" }} id="contact-heading" tabIndex={-1} className="max-w-4xl text-[clamp(44px,6.5vw,96px)] leading-[1.04] tracking-[-0.055em] outline-none">
            Big ideas.<br />Small beginnings.
          </h1>
        </div>
        <nav aria-label="Enquiry type" className="mt-8 inline-grid max-w-full grid-cols-2 gap-1 rounded-full border border-line bg-sand-light p-1">
          {talkLinks.map(({ label, href }) => {
            const active = href === (estimate ? '#estimate' : '#contact');
            return (
              <a key={href} href={href} aria-current={active ? 'page' : undefined} className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${active ? 'bg-[var(--submit-fill,#580C1F)] text-[color:var(--submit-ink,#F5F1E8)] focus-visible:outline-[color:var(--submit-ink,#F5F1E8)]' : 'hover:bg-sand-deep'}`}>
                {label}
              </a>
            );
          })}
        </nav>
        {estimate ? (
          <section aria-labelledby="estimate-heading" className="mt-8 min-h-64 border border-line bg-sand-light p-6 md:p-9 lg:p-12">
            <h2 id="estimate-heading" className="text-2xl tracking-[-0.035em]">Estimate</h2>
          </section>
        ) : <div className="mt-8 grid gap-12 md:grid-cols-3 lg:gap-20">
          <aside className="min-w-0">
            <p className="text-xs tracking-[0.12em]">01 / TELL US WHAT YOU’RE THINKING</p>
            <h2 className="mt-6 text-3xl leading-tight tracking-[-0.04em]">Every experience starts<br />with a conversation.</h2>
            <p className="mt-6 max-w-75 text-sm leading-7 text-muted">A fully formed brief or the very first spark. Tell us a little about your plans, and let’s explore what’s possible.</p>
            <a href="mailto:hello@forma.studio" className="mt-7 inline-flex min-h-11 items-center gap-3 break-all border-b border-primary text-sm focus-visible:ring-2 focus-visible:ring-primary">hello@forma.studio <Arrow diagonal /></a>
            <p className="mt-8 text-xs leading-6 tracking-[0.06em]">BASED IN EUROPE.<br />WORKING EVERYWHERE.</p>
          </aside>
          <form onSubmit={submitEnquiry} className="min-w-0 bg-sand-light p-6 md:col-span-2 md:p-9 lg:p-12">
            <h2 className="text-2xl tracking-[-0.035em]">A little about you. A little about the idea.</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Fields marked with * are required.</p>
            <div className="mt-8 grid gap-x-8 gap-y-7 lg:grid-cols-2">
              {[
                { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
                { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', required: true },
                { name: 'company', label: 'Company', type: 'text', autoComplete: 'organization', required: false },
                { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', required: false },
              ].map(field => (
                <label key={field.name} className="min-w-0 text-sm" htmlFor={`contact-${field.name}`}>
                  {field.label}{field.required ? ' *' : ' (optional)'}
                  <input id={`contact-${field.name}`} name={field.name} type={field.type} autoComplete={field.autoComplete} required={field.required} maxLength={200} className={fieldStyle} />
                </label>
              ))}
              <label htmlFor="contact-service" className="text-sm lg:col-span-2">
                What can we help with?
                <select id="contact-service" name="service" defaultValue="" className={fieldStyle}>
                  <option value="">Select a service (optional)</option>
                  {services.map(service => <option key={service.title}>{service.title}</option>)}
                  <option>Something else / Not sure yet</option>
                </select>
              </label>
              <label htmlFor="contact-message" className="text-sm lg:col-span-2">
                Tell us about your project *
                <textarea id="contact-message" name="message" required maxLength={5000} rows={4} className={`${fieldStyle} resize-y`} />
              </label>
            </div>
            <p className="mt-6 text-sm leading-6 text-muted">Preview form: your details are saved only in this browser, not sent to SAP. You can also contact us directly by email.</p>
            <button type="submit" className="mt-7 inline-flex min-h-12 items-center justify-between gap-8 bg-[var(--submit-fill,#580C1F)] px-6 py-4 text-sm text-[color:var(--submit-ink,var(--color-secondary))] transition hover:bg-[var(--submit-hover,#3d0816)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4">Save enquiry locally <Arrow diagonal /></button>
            <p role="status" className="mt-5 text-sm leading-7">{status}</p>
          </form>
        </div>}
      </section>
      <section className="bg-[var(--contact-surface,#580C1F)] px-6 py-12 text-[color:var(--accent-text,var(--color-secondary))] md:px-12 lg:px-16">
        <p className="text-xs tracking-[0.12em]">CONCEPT. CRAFT. CONNECTION.</p>
        <h2 className="mt-5 text-3xl tracking-[-0.04em] md:text-5xl">Something extraordinary starts here.</h2>
      </section>
    </main>
  );
}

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
      setMenuOpen(false);
      requestAnimationFrame(() => {
        if (isContact || !window.location.hash) window.scrollTo(0, 0);
        else document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        if (isContact) document.getElementById('contact-heading')?.focus({ preventScroll: true });
      });
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const nav = ['Work', 'Approach', 'Services'];
  const linkStyle = 'min-h-11 inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

  return (
    <div
      style={darkMode ? {
        '--color-primary': '#F5F1E8',
        '--color-secondary': '#52FFEE',
        '--accent-text': 'var(--color-secondary)',
        '--accent-ink': '#151E36',
        '--submit-fill': 'var(--color-secondary)',
        '--submit-hover': '#3DE0D0',
        '--submit-ink': 'var(--accent-ink)',
        '--color-sand': '#222E50',
        '--color-sand-light': '#2B3A62',
        '--color-sand-deep': '#19233F',
        '--color-muted': '#D0D8E8',
        '--color-line': '#6E7FA8',
        '--contact-surface': '#151E36',
        colorScheme: 'dark',
      } as React.CSSProperties : { colorScheme: 'light' }}
      className="min-h-screen overflow-x-hidden bg-sand font-sans text-primary selection:bg-secondary selection:text-[color:var(--accent-ink,#580C1F)]"
    >
      <header className="mx-6 flex min-h-26 items-center justify-between gap-3 border-b border-line md:mx-12 lg:mx-16">
        <a href="#" aria-label="SAP home" className={`${linkStyle} text-[35px] font-semibold tracking-[-2px]`}>SAP<span className="-ml-3 self-start pt-2 text-lg">®</span></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-10 md:flex">
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} className={`${linkStyle} text-sm hover:underline underline-offset-4`}>{item}</a>)}
        </nav>
        <div className="flex items-center gap-3 md:gap-6">
          <details
            className="relative hidden md:block"
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={event => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.currentTarget.open = false;
                event.currentTarget.querySelector('summary')?.focus();
              }
            }}
          >
            <summary className={`${linkStyle} cursor-pointer list-none whitespace-nowrap text-sm [&::-webkit-details-marker]:hidden`}>
              Let’s talk
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="m4 6 4 4 4-4" /></svg>
            </summary>
            <div className="absolute right-0 top-full z-20 mt-2 min-w-40 border border-line bg-sand-light p-2 shadow-lg">
              {talkLinks.map(({ label, href }) => (
                <a key={href} href={href} aria-current={pageHash === href ? 'page' : undefined} className={`${linkStyle} flex px-3 text-sm hover:bg-sand-deep`} onClick={event => {
                  const disclosure = event.currentTarget.closest('details');
                  if (disclosure) {
                    disclosure.open = false;
                    disclosure.querySelector('summary')?.focus();
                  }
                }}>{label}</a>
              ))}
            </div>
          </details>
          <button
            type="button"
            aria-label="Dark mode"
            aria-pressed={darkMode}
            onClick={() => setDarkMode(value => !value)}
            className={`${linkStyle} rounded-full border border-line px-3 text-sm hover:bg-sand-deep`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0" aria-hidden="true">
              {darkMode ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />}
            </svg>
            {darkMode ? 'Light' : 'Dark'}
          </button>
          <button aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className={`${linkStyle} px-2 text-sm md:hidden`}>{menuOpen ? 'Close −' : 'Menu +'}</button>
        </div>
      </header>
      {menuOpen && <nav aria-label="Mobile navigation" className="mx-6 flex flex-col border-b border-line py-4 md:hidden">
        {nav.map(item => <a className={linkStyle} key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        {talkLinks.map(({ label, href }) => <a className={linkStyle} key={href} href={href} aria-current={pageHash === href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>}

      {contactPage ? <ContactPage key={pageHash} estimate={pageHash === '#estimate'} /> : <main>
        <section className="relative isolate flex min-h-[38rem] flex-col bg-stone-900 px-6 pt-12 text-white md:min-h-[44rem] md:px-12 md:pt-16 lg:px-16 lg:pt-18" aria-labelledby="hero-heading">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <Photo src="/images/stage-production.png" alt="" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.83)_0%,rgba(0,0,0,0.75)_46%,rgba(0,0,0,0.28)_68%,rgba(0,0,0,0.9)_100%)]" />
          </div>
          <div className="mb-8 flex items-center gap-2.5 text-sm tracking-[0.12em]">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" /> INDEPENDENT EVENT PRODUCTION STUDIO
          </div>
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <h1 id="hero-heading" style={{ fontFamily: "'Bebas Neue', sans-serif", color: "var(--color-primary)", boxShadow: "none", filter: "none", backdropFilter: "blur(4px)" }} className="text-[clamp(60px,7.7vw,122px)] leading-[0.99] font-normal tracking-[-0.045em]">
              Made to happen.<br /><span className="decoration-secondary underline decoration-[0.035em] underline-offset-[0.12em]">Built to be felt.</span>
            </h1>
            <div className="max-w-70 pb-1 lg:mb-1">
              <p className="text-sm leading-relaxed">We turn ideas into experiences.<br />Thoughtfully designed. Precisely produced.<br />Remembered long after.</p>
              <a href="#work" className="mt-5 inline-flex min-h-11 items-center gap-3 border-b border-white pb-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Discover our work <Arrow diagonal /></a>
            </div>
          </div>
          <div className="mt-auto flex items-end justify-between gap-4 pt-36 pb-6">
            <div><p className="mb-2 text-sm tracking-[0.13em] text-secondary">FROM VISION TO REALITY</p><p className="text-lg tracking-tight">Extraordinary is in the details.</p></div>
            <a href="#work" aria-label="Explore our projects" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Arrow diagonal /></a>
          </div>
          <div className="flex flex-wrap justify-between gap-3 border-t border-white/50 py-4 text-sm tracking-[0.07em]"><span>CONCEPT. CRAFT. CONNECTION.</span><span>BASED IN EUROPE. WORKING EVERYWHERE.</span></div>
        </section>

        <section id="approach" className="grid scroll-mt-8 gap-8 px-6 py-20 md:grid-cols-3 md:px-12 md:py-28 lg:px-16">
          <p className="text-xs tracking-[0.12em]">01 / THE WAY WE SEE IT</p>
          <div className="md:col-span-2">
            <h2 className="max-w-4xl text-[clamp(30px,3.4vw,50px)] leading-[1.16] tracking-[-0.045em]">Good events bring people together.<br />Great ones make them feel something.</h2>
            <div className="mt-8 grid gap-6 text-sm leading-7 text-muted lg:grid-cols-2 lg:gap-14">
              <p>We’re SAP, an independent event production studio working at the intersection of creativity and precision. We create experiences that connect people, brands, and ideas.</p>
              <p>From the big picture to the smallest detail, we bring a considered approach to everything we do. No noise. No unnecessary layers. Just purposeful work, beautifully delivered.</p>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-8 border-t border-line bg-sand-light px-6 py-12 md:px-12 lg:px-16">
          <div className="mb-10 flex items-center justify-between gap-5">
            <div><p className="mb-5 text-xs tracking-[0.12em]">02 / SELECTED WORK</p><h2 className="text-4xl tracking-[-0.05em] md:text-5xl">Ideas, brought to life.</h2></div>
            <button onClick={() => setShowAll(!showAll)} aria-expanded={showAll} className={`${linkStyle} border-b border-primary text-sm`}>{showAll ? 'Show selected' : 'View all projects'} <Arrow diagonal /></button>
          </div>
          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
            {projects.slice(0, showAll ? 3 : 2).map((project, index) => (
              <article key={project.name} className="min-w-0">
                <button onClick={() => setSelectedProject(selectedProject === index ? null : index)} aria-expanded={selectedProject === index} aria-label={`View ${project.client} project`} className="group block w-full text-left focus-visible:ring-2 focus-visible:ring-primary">
                  <div className="relative overflow-hidden bg-sand-deep">
                    <Photo src={project.image} alt={project.name} className="aspect-[1.46] w-full object-cover grayscale transition duration-700 group-hover:scale-[1.035]" />
                    <span className="absolute right-5 bottom-5 flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-[color:var(--accent-ink,#580C1F)]"><Arrow diagonal /></span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4 text-xs tracking-[0.06em] text-muted"><span>{project.client}</span><span>{project.year}</span></div>
                  <h3 className="mt-2 text-2xl tracking-[-0.04em]">{project.name}</h3>
                  <p className="mt-2 text-sm text-muted">{project.type}</p>
                </button>
                {selectedProject === index && <div className="mt-5 border-t border-line pt-5"><p className="max-w-lg text-sm leading-7 text-muted">{project.detail}</p><a href="#contact" className={`${linkStyle} mt-3 text-sm underline underline-offset-4`}>Create something with us <Arrow /></a></div>}
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="mx-6 mt-12 grid scroll-mt-8 gap-10 border-t border-line py-16 md:mx-12 md:grid-cols-3 md:py-24 lg:mx-16">
          <div><p className="mb-6 text-xs tracking-[0.12em]">03 / WHAT WE DO</p><h2 className="text-4xl leading-tight tracking-[-0.05em]">One vision.<br />Every detail.</h2><p className="mt-6 max-w-62 text-sm leading-6 text-muted">An end-to-end partner.<br />From the first spark to the final moment.</p></div>
          <div className="md:col-span-2">
            {services.map((service, index) => (
              <div key={service.title} className="border-b border-line first:border-t">
                <h3><button onClick={() => setActiveService(activeService === index ? null : index)} aria-expanded={activeService === index} aria-controls={`service-${index}`} className="flex min-h-22 w-full items-center gap-6 py-5 text-left focus-visible:ring-2 focus-visible:ring-primary"><span className="text-xs text-muted">0{index + 1}</span><span className="flex-1 text-2xl tracking-[-0.035em]">{service.title}</span><span className="text-2xl font-light">{activeService === index ? '−' : '+'}</span></button></h3>
                {activeService === index && <div id={`service-${index}`} className="pb-7 pl-10"><p className="max-w-xl text-sm leading-7 text-muted">{service.text}</p><p className="mt-5 text-xs leading-6 tracking-[0.06em]">{service.tags}</p></div>}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[var(--contact-surface,#580C1F)] text-[color:var(--accent-text,var(--color-secondary))] px-6 py-16 md:px-12 md:py-22 lg:px-16">
          <p className="mb-8 text-xs tracking-[0.12em]">HAVE SOMETHING IN MIND?</p>
          <a href="#contact" className="group flex min-h-11 items-center justify-between gap-6 focus-visible:ring-2 focus-visible:ring-secondary">
            <h2 className="text-[clamp(48px,7.5vw,112px)] leading-none tracking-[-0.065em]">Let’s make it happen.</h2>
            <Arrow diagonal className="h-10 w-10 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:h-20 md:w-20" />
          </a>
          <p className="mt-8 text-sm text-white">Big ambitions. Small beginnings. It all starts with a conversation.</p>
        </section>
      </main>}
      <footer className="flex flex-col justify-between gap-8 bg-sand-deep px-6 py-9 md:flex-row md:items-center md:px-12 lg:px-16">
        <a href="#" className={`${linkStyle} text-3xl font-semibold tracking-[-2px]`} aria-label="SAP back to top">SAP®</a>
        <p className="text-xs text-muted">© {new Date().getFullYear()} SAP Studio. Thoughtfully made.</p>
        <a href="mailto:hello@forma.studio" className={`${linkStyle} text-sm`}>hello@forma.studio <Arrow diagonal /></a>
      </footer>
    </div>
  );
}
