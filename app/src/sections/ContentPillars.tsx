import { Heart, Moon, Dumbbell, Apple, ShieldAlert, Users2, Sparkles, Stethoscope } from 'lucide-react';

const ContentPillars = () => {
  const pillars = [
    { icon: Heart, title: "Women's Health" },
    { icon: Moon, title: 'Sleep' },
    { icon: Dumbbell, title: 'Fitness' },
    { icon: Apple, title: 'Nutrition' },
    { icon: ShieldAlert, title: 'Myth Busting' },
    { icon: Users2, title: 'Real Stories' },
    { icon: Sparkles, title: 'Practical Tools' },
    { icon: Stethoscope, title: 'Expert Insights' },
  ];

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Bold red background */}
      <div className="absolute inset-0 bg-wellness-red" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-black/10 rounded-l-[100px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Visual */}
          <div className="relative reveal">
            <div className="rounded-3xl overflow-hidden shadow-premium">
              <img
                src="/wellness-illustration.jpg"
                alt="Wellness Illustration"
                className="w-full h-auto object-cover aspect-[3/4]"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-5 shadow-premium">
              <p className="font-serif text-3xl font-semibold text-wellness-red">8</p>
              <p className="text-sm text-muted-charcoal">Content Pillars</p>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="reveal">
              <span className="text-sm font-medium text-white/70 uppercase tracking-wider mb-4 block">
                What We Cover
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6">
                Topics that matter.
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                Every episode dives deep into subjects affecting your daily life, 
                backed by science and delivered with clarity.
              </p>
            </div>

            {/* Pillars Grid */}
            <div className="grid grid-cols-2 gap-3">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl transition-all hover:bg-white/20 reveal"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <pillar.icon size={20} className="text-white" />
                  <span className="text-sm font-medium text-white">{pillar.title}</span>
                </div>
              ))}
            </div>

            {/* Release note */}
            <div className="mt-8 reveal">
              <div className="inline-flex items-center gap-3 px-5 py-3 bg-white/10 rounded-full">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-sm text-white">New episodes weekly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentPillars;
