import { Calendar, TrendingUp, Users, BookOpen, Mic2, Video } from 'lucide-react';

const GrowthVision = () => {
  const growthAreas = [
    { icon: Calendar, title: '5 Seasons', subtitle: '40 episodes in 2026' },
    { icon: TrendingUp, title: 'Multi-Platform', subtitle: 'Spotify, Apple, YouTube' },
    { icon: Users, title: 'Events', subtitle: 'Quarterly wellness gatherings' },
    { icon: BookOpen, title: 'Newsletter', subtitle: 'Weekly insights' },
    { icon: Mic2, title: 'Mini Episodes', subtitle: 'Solo wellness check-ins' },
    { icon: Video, title: 'Video Content', subtitle: 'Enhanced production' },
  ];

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-soft-ivory" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-wellness-red/5" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            2026 Vision
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-4">
            Building something bigger.
          </h2>
          <p className="text-lg text-muted-charcoal">
            From podcast to wellness media platform.
          </p>
        </div>

        {/* Growth Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto mb-12">
          {growthAreas.map((area, index) => (
            <div
              key={area.title}
              className="bg-white rounded-2xl p-6 shadow-xs hover:shadow-soft transition-all hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-wellness-red flex items-center justify-center mb-4">
                <area.icon size={22} className="text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-1">
                {area.title}
              </h3>
              <p className="text-sm text-muted-charcoal">{area.subtitle}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center reveal">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-wellness-red text-white rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-sm font-medium">Partner with us from the start</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthVision;
