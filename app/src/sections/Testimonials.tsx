import { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionContent } from '@/contexts/SiteContent';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const cms = useSectionContent('Testimonials');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      quote:
        "Lauren brought exactly what we needed — credibility, warmth, and the ability to make complex health topics accessible to our audience.",
      author: 'Sarah Mitchell',
      role: 'Event Director, Women in Wellness Summit',
    },
    {
      quote:
        'Working with Lauren was seamless. She understood our brand values and delivered content that genuinely resonated with our community.',
      author: 'Emma Collins',
      role: 'Marketing Director, Aurora Wellness',
    },
    {
      quote:
        'Her segments are always our highest-performing health content. Lauren has that rare ability to be both authoritative and relatable.',
      author: 'David Byrne',
      role: 'Producer, RTÉ Morning Show',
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

      // Cards stagger with 3D flip effect
      const cards = cardsRef.current?.querySelectorAll('.testimonial-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 80, rotateX: -15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Quote icons animation
      const quotes = cardsRef.current?.querySelectorAll('.quote-icon');
      if (quotes) {
        gsap.fromTo(
          quotes,
          { scale: 0, rotate: -180 },
          {
            scale: 1,
            rotate: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 relative bg-white overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-wellness-red/[0.02] rounded-l-[150px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-tight mb-4">
            {cms.heading ?? 'What people say.'}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8" style={{ perspective: '1000px' }}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card bg-white rounded-3xl p-8 border border-charcoal/10 transition-all duration-500 hover:shadow-xl hover:-translate-y-3 group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Quote
                size={32}
                className="quote-icon text-wellness-red/30 mb-6 transition-all duration-300 group-hover:text-wellness-red group-hover:scale-110"
              />

              <p className="text-charcoal leading-relaxed mb-8 text-lg">"{testimonial.quote}"</p>

              <div className="border-t border-charcoal/10 pt-6">
                <p className="font-medium text-charcoal">{testimonial.author}</p>
                <p className="text-sm text-muted-charcoal">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
