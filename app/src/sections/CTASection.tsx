import { Play, Handshake, ArrowRight } from 'lucide-react';
import { useSectionContent } from '@/contexts/SiteContent';

const CTASection = () => {
  const cms = useSectionContent('CTA');
  return (
    <section className="py-20 lg:py-24 relative overflow-hidden">
      {/* Bold red background */}
      <div className="absolute inset-0 bg-wellness-red" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-black/10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl" />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center reveal">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
            {cms.heading ?? 'Ready to dive in?'}
          </h2>
          <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-xl mx-auto">
            {cms.body ?? 'Start listening today or explore partnership opportunities.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#listen"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#listen')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center justify-center px-8 py-4 bg-white text-wellness-red font-medium rounded-xl transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <Play size={20} className="mr-3" />
              {cms.cta ?? 'Start Listening'}
              <ArrowRight
                size={16}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-medium rounded-xl transition-all hover:bg-white/10"
            >
              <Handshake size={20} className="mr-3" />
              {cms.ctaSecondary ?? 'Partner With Us'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
