import { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionContent } from '@/contexts/SiteContent';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const cms = useSectionContent('Hero');
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const floatingBadgeRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([badgeRef.current, headlineRef.current, subheadRef.current, ctaRef.current, trustRef.current], {
        opacity: 0,
        y: 40,
      });
      gsap.set(imageRef.current, { opacity: 0, x: 60, scale: 0.95 });
      gsap.set(floatingBadgeRef.current, { opacity: 0, y: 30, scale: 0.9 });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(badgeRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
        .to(
          headlineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          subheadRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          trustRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          imageRef.current,
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
          },
          '-=1'
        )
        .to(
          floatingBadgeRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
          },
          '-=0.4'
        );

      // Parallax on scroll
      gsap.to(imageRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-white">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-wellness-red/[0.02] rounded-l-[200px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-wellness-red/[0.02] rounded-full blur-2xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            {/* Badge */}
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-wellness-red/10 backdrop-blur-sm rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-wellness-red rounded-full animate-pulse" />
              <span className="text-sm font-medium text-wellness-red">Now Booking for 2026</span>
            </div>

            {/* Headline */}
            <h1
              ref={headlineRef}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl text-charcoal leading-[1.05] mb-6"
            >
              {cms.heading ?? <>Pharmacist. Speaker. <span className="italic text-wellness-red">Trusted Voice</span> in Health & Wellness.</>}
            </h1>

            {/* Subheadline */}
            <p ref={subheadRef} className="text-lg text-muted-charcoal leading-relaxed mb-8 max-w-lg">
              {cms.body ?? 'Bringing clinical insight to the conversations shaping how we live, eat, and feel well.'}
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollToSection('#book')}
                className="group inline-flex items-center justify-center px-8 py-4 bg-wellness-red text-white font-medium text-sm tracking-wide rounded-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-105"
              >
                {cms.cta ?? 'Book Lauren'}
                <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection('#work')}
                className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-charcoal/20 text-charcoal font-medium text-sm tracking-wide rounded-full transition-all duration-300 hover:border-wellness-red hover:text-wellness-red hover:-translate-y-1"
              >
                <Play size={16} className="mr-2" />
                {cms.ctaSecondary ?? 'View Work'}
              </button>
            </div>

            {/* Trust badges */}
            <div ref={trustRef} className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-muted-charcoal">
                <svg className="w-5 h-5 text-wellness-red" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <span className="text-sm">Qualified Pharmacist</span>
              </div>
              <div className="flex items-center gap-2 text-muted-charcoal">
                <svg className="w-5 h-5 text-wellness-red" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <span className="text-sm">RTÉ Contributor</span>
              </div>
              <div className="flex items-center gap-2 text-muted-charcoal">
                <svg className="w-5 h-5 text-wellness-red" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <span className="text-sm">Podcast Host</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="order-1 lg:order-2 relative">
            <div className="relative">
              {/* Subtle glow behind image */}
              <div className="absolute -inset-4 bg-wellness-red/10 rounded-[2.5rem] blur-2xl" />

              {/* Main image */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-premium border-4 border-wellness-red/10">
                <img
                  src={cms.image ?? '/lauren-hero-v3.jpg'}
                  alt="Lauren O'Reilly"
                  className="w-full h-auto object-cover aspect-[3/4]"
                />
              </div>

              {/* Floating badge - Red */}
              <div
                ref={floatingBadgeRef}
                className="absolute -bottom-6 -left-6 bg-wellness-red rounded-2xl p-5 shadow-premium text-white"
              >
                <p className="font-serif text-3xl font-semibold">10+</p>
                <p className="text-sm text-white/80">Years Experience</p>
              </div>

              {/* Decorative accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-wellness-red/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
