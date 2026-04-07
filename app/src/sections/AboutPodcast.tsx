import { Mic2, Users, Lightbulb } from 'lucide-react';

const AboutPodcast = () => {
  const features = [
    {
      icon: Mic2,
      title: 'Evidence-Led',
      description: 'Science-backed conversations. No trends. No hype.',
    },
    {
      icon: Users,
      title: 'Real Experts',
      description: 'Qualified professionals and lived experience.',
    },
    {
      icon: Lightbulb,
      title: 'Practical',
      description: 'Actionable insights you can use immediately.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background with red accent */}
      <div className="absolute inset-0 bg-soft-ivory" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-wellness-red/5" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div className="relative reveal">
            <div className="relative rounded-3xl overflow-hidden shadow-premium">
              <img
                src="/studio-scene.jpg"
                alt="The Wellness Script Studio"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              {/* Red overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-wellness-red/30 via-transparent to-transparent" />
            </div>
            
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 bg-wellness-red rounded-2xl p-6 shadow-premium text-white">
              <p className="font-serif text-4xl font-semibold">8</p>
              <p className="text-sm text-white/80">Episodes per season</p>
            </div>

            {/* Decorative red circle */}
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-wellness-red/10 rounded-full blur-2xl" />
          </div>

          {/* Right - Content */}
          <div>
            <div className="reveal">
              <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
                The Podcast
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-6">
                Making sense of wellness.
              </h2>
              <p className="text-lg text-muted-charcoal leading-relaxed mb-8">
                The Wellness Script cuts through the noise. Each episode brings 
                you evidence-led conversations that genuinely help you live better.
              </p>
            </div>

            {/* Features - minimal */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-xs reveal"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-wellness-red flex items-center justify-center flex-shrink-0">
                    <feature.icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-charcoal">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mission tagline */}
            <div className="mt-8 reveal">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-wellness-red/10 rounded-full">
                <span className="w-2 h-2 bg-wellness-red rounded-full" />
                <span className="text-sm font-medium text-wellness-red">
                  Wellness grounded in reality, not trends.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPodcast;
