import { Microscope, MessageCircle, Ban, Lightbulb, Award } from 'lucide-react';

const WhyStandOut = () => {
  const differentiators = [
    {
      icon: Microscope,
      title: 'Evidence-Led',
      description: 'Science-backed. No pseudoscience.',
    },
    {
      icon: MessageCircle,
      title: 'Clear & Kind',
      description: 'Complex topics made accessible.',
    },
    {
      icon: Ban,
      title: 'No Nonsense',
      description: 'No trends. No miracle cures.',
    },
    {
      icon: Lightbulb,
      title: 'Practical',
      description: 'Actionable insights every episode.',
    },
    {
      icon: Award,
      title: 'Premium Production',
      description: 'Broadcast-level audio & video.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-warm-stone/30" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-wellness-red/5" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div>
            <div className="reveal">
              <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
                Why We're Different
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-6">
                In a crowded space, we stand out.
              </h2>
            </div>

            {/* Differentiators */}
            <div className="space-y-3">
              {differentiators.map((item, index) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-xs reveal"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-wellness-red flex items-center justify-center flex-shrink-0">
                    <item.icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-charcoal">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative reveal">
            <div className="rounded-3xl overflow-hidden shadow-premium">
              <img
                src="/podcast-artwork.jpg"
                alt="The Wellness Script"
                className="w-full h-auto object-cover aspect-square"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-wellness-red rounded-2xl p-5 shadow-premium text-white">
              <p className="font-serif text-3xl font-semibold">100%</p>
              <p className="text-sm text-white/80">Transparency</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyStandOut;
