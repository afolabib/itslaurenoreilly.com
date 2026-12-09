import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionContent } from '@/contexts/SiteContent';

gsap.registerPlugin(ScrollTrigger);

const FeaturedWork = () => {
  const cms = useSectionContent('Portfolio');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const works = [
    {
      title: 'Women in Wellness Summit',
      category: 'Speaking',
      description: 'Keynote on navigating health misinformation in the digital age.',
      image: '/speaking.jpg',
      stats: '500+ attendees',
    },
    {
      title: 'RTÉ Morning Show',
      category: 'Media',
      description: 'Regular health segments discussing trending wellness topics.',
      image: '/media-tv.jpg',
      stats: 'National broadcast',
    },
    {
      title: 'Aurora Wellness Collaboration',
      category: 'Brand Partnership',
      description: 'Product education campaign for premium skincare line.',
      image: '/brand-collab.jpg',
      stats: '2M+ impressions',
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

      // Work cards animation with image reveal
      const cards = gridRef.current?.querySelectorAll('.work-card');
      cards?.forEach((card, index) => {
        const overlay = card.querySelector('.card-overlay');
        const image = card.querySelector('img');
        const content = card.querySelector('.card-content');

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        // Image overlay wipe
        cardTl.fromTo(
          overlay,
          { scaleX: 1 },
          {
            scaleX: 0,
            duration: 1,
            ease: 'power4.inOut',
            transformOrigin: 'right center',
          }
        );

        // Image scale
        cardTl.fromTo(
          image,
          { scale: 1.3 },
          {
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
          },
          '-=0.8'
        );

        // Content fade in
        cardTl.fromTo(
          content,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
          },
          `-=${0.6 - index * 0.1}`
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="py-24 lg:py-32 relative bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-wellness-red/[0.03] rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
              Featured Work
            </span>
            <h2 className="section-title">
              {cms.heading ?? 'Recent highlights.'}
            </h2>
          </div>
          <button className="btn-secondary group self-start transition-all duration-300 hover:shadow-lg">
            {cms.cta ?? 'View All Work'}
            <ArrowUpRight
              size={16}
              className="ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>

        {/* Work Grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work) => (
            <div key={work.title} className="work-card group cursor-pointer">
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden mb-5 border-4 border-wellness-red/10 group-hover:border-wellness-red/30 transition-all duration-500">
                {/* Overlay for reveal */}
                <div
                  className="card-overlay absolute inset-0 bg-wellness-red z-10"
                  style={{ transformOrigin: 'right center' }}
                />
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-wellness-red/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Play button for media */}
                {work.category === 'Media' && (
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-14 h-14 rounded-full bg-wellness-red flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                      <Play size={24} className="text-white ml-1" />
                    </div>
                  </div>
                )}
                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-wellness-red rounded-full z-20 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-xs font-medium text-white">{work.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="card-content">
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2 group-hover:text-wellness-red transition-colors duration-300">
                  {work.title}
                </h3>
                <p className="text-muted-charcoal text-sm mb-3">{work.description}</p>
                <span className="inline-block text-xs font-medium text-wellness-red bg-wellness-red/10 px-3 py-1 rounded-full transition-all duration-300 group-hover:bg-wellness-red group-hover:text-white">
                  {work.stats}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
