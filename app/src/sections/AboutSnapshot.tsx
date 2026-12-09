import { useEffect, useRef } from 'react';
import { useSectionContent } from '@/contexts/SiteContent';
import { GraduationCap, Mic2, Award, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSnapshot = () => {
  const cms = useSectionContent('About');
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<HTMLImageElement>(null);

  const credentials = [
    {
      icon: GraduationCap,
      title: 'Qualified Pharmacist',
      description: 'Years of clinical expertise',
    },
    {
      icon: Mic2,
      title: 'Experienced Media Contributor',
      description: 'Regular RTÉ contributor',
    },
    {
      icon: Award,
      title: 'Trusted Authority',
      description: 'Evidence-based approach',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content reveal animation
      const contentElements = contentRef.current?.querySelectorAll('.reveal-item');
      if (contentElements) {
        gsap.fromTo(
          contentElements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Image reveal with overlay wipe
      gsap.fromTo(
        overlayRef.current,
        { scaleX: 1 },
        {
          scaleX: 0,
          duration: 1.2,
          ease: 'power4.inOut',
          transformOrigin: 'right center',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        imgInnerRef.current,
        { scale: 1.3 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Floating stat animation
      const floatingStat = imageRef.current?.querySelector('.floating-stat');
      if (floatingStat) {
        gsap.fromTo(
          floatingStat,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: imageRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 lg:py-32 relative bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-wellness-red/[0.03] rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div ref={contentRef}>
            <div className="reveal-item">
              <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
                About Lauren
              </span>
              <h2 className="section-title mb-6">
                {cms.heading ?? <>Clarity in a <span className="text-wellness-red">complex</span> world.</>}
              </h2>
            </div>

            <div className="space-y-4 mb-8">
              <p className="reveal-item text-lg text-muted-charcoal leading-relaxed">
                {cms.body ?? <>I'm a pharmacist. I spend my days translating what the science actually says — on TV, on social media, and on stage.</>}
              </p>
              {!cms.body && (
                <p className="reveal-item text-muted-charcoal leading-relaxed">
                  Health and wellness should be clear, backed by evidence, honest, and useful. Most of the time, it isn't. That's the gap I work in.
                </p>
              )}
            </div>

            {/* Credentials */}
            <div className="space-y-3 mb-8">
              {credentials.map((cred, index) => (
                <div
                  key={cred.title}
                  className="reveal-item flex items-center gap-4 p-4 bg-white rounded-xl shadow-soft border border-charcoal/10 border-l-4 border-l-wellness-red transition-all duration-300 hover:shadow-lg hover:-translate-x-1"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-wellness-red flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110">
                    <cred.icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal">{cred.title}</h3>
                    <p className="text-sm text-muted-charcoal">{cred.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="reveal-item btn-secondary group">
              Read Full Story
              <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right - Visual */}
          <div ref={imageRef} className="relative">
            <div className="absolute -inset-4 bg-wellness-red/10 rounded-[2.5rem] blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-premium border-4 border-wellness-red/10">
              {/* Overlay for reveal effect */}
              <div
                ref={overlayRef}
                className="absolute inset-0 bg-wellness-red z-10"
                style={{ transformOrigin: 'right center' }}
              />
              <img
                ref={imgInnerRef}
                src={cms.image ?? '/lauren-podcast-new.jpg'}
                alt="Lauren O'Reilly"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>

            {/* Floating stat - Red */}
            <div className="floating-stat absolute -bottom-6 -right-6 bg-wellness-red rounded-2xl p-5 shadow-premium text-white">
              <p className="font-serif text-3xl font-semibold">50+</p>
              <p className="text-sm text-white/80">Media Appearances</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSnapshot;
