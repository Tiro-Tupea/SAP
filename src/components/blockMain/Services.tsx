import { useState } from 'react';

export const services = [
  { title: 'Creative direction', text: 'The idea before the experience. We define the story, build the concept, and create a visual world that makes every touchpoint feel unmistakably yours.', tags: 'CONCEPT DEVELOPMENT / ART DIRECTION / EXPERIENCE STRATEGY' },
  { title: 'Event production', text: 'From the first technical drawing to the final cue. We bring the right people, partners, and precise planning together to make ambitious ideas happen.', tags: 'FULL-SERVICE PRODUCTION / TECHNICAL DIRECTION / SHOW MANAGEMENT' },
  { title: 'Spatial design', text: 'Spaces that change how people feel. We design considered environments, stages, and installations that turn a location into an experience.', tags: 'SET DESIGN / SCENOGRAPHY / LIGHTING & ENVIRONMENTS' },
  { title: 'Guest experience', text: 'Every detail, from arrival to the last goodbye. Thoughtful hospitality and effortless logistics let your guests focus on being in the moment.', tags: 'GUEST JOURNEY / HOSPITALITY / ON-SITE MANAGEMENT' },
];

export function Services() {
  const [activeService, setActiveService] = useState<number | null>(0);
  return (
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
  );
}
