import { useEffect, useRef } from 'react';
import { Headphones, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionContent } from '@/contexts/SiteContent';

gsap.registerPlugin(ScrollTrigger);

const PodcastConnect = () => {
  const cms = useSectionContent('Podcast');
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const platforms = [
    { name: 'Spotify', icon: 'SP' },
    { name: 'Apple', icon: 'AP' },
    { name: 'YouTube', icon: 'YT' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animations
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

      // Stats counter animation
      const statNumbers = statsRef.current?.querySelectorAll('.stat-number');
      statNumbers?.forEach((stat) => {
        const endValue = parseInt(stat.getAttribute('data-value') || '0');
        const suffix = stat.getAttribute('data-suffix') || '';

        gsap.fromTo(
          stat,
          { innerText: '0' },
          {
            innerText: endValue,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            onUpdate: function () {
              stat.textContent = Math.floor(parseFloat(stat.textContent || '0')) + suffix;
            },
          }
        );
      });

      // Image reveal
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Floating badge
      const floatingBadge = imageRef.current?.querySelector('.floating-badge');
      if (floatingBadge) {
        gsap.fromTo(
          floatingBadge,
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

      // Platform pills stagger
      const platformPills = contentRef.current?.querySelectorAll('.platform-pill');
      if (platformPills) {
        gsap.fromTo(
          platformPills,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: platformPills[0],
              start: 'top 85%',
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
      <div className="absolute top-0 left-0 w-1/2 h-full bg-wellness-red/[0.02] rounded-r-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div ref={contentRef}>
            <div className="reveal-item">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-wellness-red/10 backdrop-blur-sm rounded-full mb-6">
                <Headphones size={16} className="text-wellness-red" />
                <span className="text-sm font-medium text-wellness-red">The Wellness Script</span>
              </div>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-tight mb-6">
                {cms.heading ?? 'The Wellness Script Podcast.'}
              </h2>

              <p className="text-lg text-muted-charcoal leading-relaxed mb-8">
                {cms.body ?? 'The Wellness Script is where I dive deep into health topics with experts, share evidence-based insights, and build a community of wellness-curious listeners.'}
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8 reveal-item">
              <div>
                <p className="font-serif text-4xl font-semibold text-wellness-red leading-none">17+</p>
                <p className="text-sm text-muted-charcoal mt-2">Episodes</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-semibold text-wellness-red leading-none">10K+</p>
                <p className="text-sm text-muted-charcoal mt-2">Downloads (2026 YTD)</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-semibold text-wellness-red leading-none">Jan 2026</p>
                <p className="text-sm text-muted-charcoal mt-2">Launched</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-semibold text-wellness-red leading-none">2M+</p>
                <p className="text-sm text-muted-charcoal mt-2">Social Impressions</p>
              </div>
            </div>

            {/* Platforms */}
            <div className="flex flex-wrap gap-3 mb-8 reveal-item">
              {platforms.map((platform) => (
                <span
                  key={platform.name}
                  className="platform-pill px-4 py-2 bg-wellness-red rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                >
                  {platform.name}
                </span>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://wellnessscriptpod.com"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal-item group inline-flex items-center justify-center px-8 py-4 bg-wellness-red text-white font-medium text-sm tracking-wide rounded-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-105"
            >
              {cms.cta ?? 'Visit Podcast Site'}
              <ExternalLink size={16} className="ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right - Visual */}
          <div ref={imageRef} className="relative">
            <div className="absolute -inset-4 bg-wellness-red/10 rounded-[2.5rem] blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-premium border-4 border-wellness-red/10">
              <img
                src="/lauren-podcast-new.jpg"
                alt="Lauren O'Reilly Podcast Host"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>

            {/* Floating badge - Red */}
            <div className="floating-badge absolute -bottom-6 -left-6 bg-wellness-red rounded-2xl p-5 shadow-premium text-white">
              <p className="font-serif text-2xl font-semibold">Now Streaming</p>
              <p className="text-sm text-white/80">Season 2</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PodcastConnect;
