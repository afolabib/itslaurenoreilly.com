import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CredibilityStrip = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);

  const logos = [
    { name: 'RTÉ', abbr: 'RTÉ' },
    { name: 'The Wellness Script', abbr: 'WS' },
    { name: 'Spotify', abbr: 'SP' },
    { name: 'Apple Podcasts', abbr: 'AP' },
    { name: 'YouTube', abbr: 'YT' },
    { name: 'Instagram', abbr: 'IG' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label animation
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Logos stagger animation
      const logoItems = logosRef.current?.querySelectorAll('.logo-item');
      if (logoItems) {
        gsap.fromTo(
          logoItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: logosRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 relative bg-white border-y border-charcoal/10 overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <p ref={labelRef} className="text-sm text-muted-charcoal uppercase tracking-wider whitespace-nowrap">
            Featured In
          </p>

          <div ref={logosRef} className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="logo-item flex items-center gap-2 text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:scale-110 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-wellness-red/10 flex items-center justify-center text-xs font-medium transition-all duration-300 hover:bg-wellness-red hover:text-white">
                  {logo.abbr}
                </div>
                <span className="text-sm font-medium hidden sm:block">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredibilityStrip;
