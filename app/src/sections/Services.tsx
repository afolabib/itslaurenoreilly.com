import { useEffect, useRef } from 'react';
import { Mic, Tv, Handshake, MessageSquare, BookOpen, Headphones, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionContent } from '@/contexts/SiteContent';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const cms = useSectionContent('Services');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      icon: Mic,
      title: 'Speaking Engagements',
      description: 'Keynotes, panels, and workshops on health, wellness, and evidence-based living.',
      cta: 'Enquire Now',
    },
    {
      icon: Tv,
      title: 'Media & TV',
      description: 'Expert commentary, interviews, and segments for broadcast and digital media.',
      cta: 'Book for Media',
    },
    {
      icon: Handshake,
      title: 'Brand Partnerships',
      description: 'Authentic collaborations with health-focused brands that align with my values.',
      cta: 'Discuss Partnership',
    },
    {
      icon: MessageSquare,
      title: 'Consulting',
      description: 'Advisory services for wellness brands, startups, and health organisations.',
      cta: 'Get in Touch',
    },
    {
      icon: BookOpen,
      title: 'Digital Products',
      description: 'Guides, courses, and resources for audiences seeking credible health information.',
      cta: 'Coming Soon',
      comingSoon: true,
    },
    {
      icon: Headphones,
      title: 'Podcast Partnership',
      description: 'Sponsorships and collaborations with The Wellness Script Podcast — reaching engaged health-curious listeners.',
      cta: 'Visit Podcast Site',
      href: 'https://wellnessscriptpod.com',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="py-24 lg:py-32 relative bg-white overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-wellness-red/[0.02] rounded-r-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-tight mb-4">
            {cms.heading ?? <>Ways to work <span className="text-wellness-red">together</span>.</>}
          </h2>
          <p className="text-muted-charcoal">
            {cms.body ?? "From keynote stages to brand collaborations, here's how we can partner."}
          </p>
        </div>

        {/* Services Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card bg-white rounded-3xl p-8 transition-all duration-500 border border-charcoal/10 hover:border-wellness-red/30 hover:shadow-xl hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-wellness-red/10 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <service.icon size={26} className="text-wellness-red" />
              </div>

              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">{service.title}</h3>

              <p className="text-muted-charcoal leading-relaxed mb-6">{service.description}</p>

              {service.href ? (
                <a
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 text-wellness-red hover:text-wellness-red-hover hover:gap-3"
                >
                  {service.cta}
                  <ArrowRight size={14} />
                </a>
              ) : (
                <button
                  className={`inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                    service.comingSoon
                      ? 'text-soft-grey cursor-not-allowed'
                      : 'text-wellness-red hover:text-wellness-red-hover hover:gap-3'
                  }`}
                >
                  {service.cta}
                  {!service.comingSoon && <ArrowRight size={14} />}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
