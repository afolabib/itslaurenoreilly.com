import { Handshake, Mic2, Volume2, FileText, Instagram, Star, CheckCircle2, ArrowRight } from 'lucide-react';

const Sponsorship = () => {
  const packageFeatures = [
    { icon: Mic2, text: 'Host-read ad in every episode' },
    { icon: Volume2, text: 'Sponsor mention in every outro' },
    { icon: FileText, text: 'Show notes with clickable links' },
    { icon: Instagram, text: 'Tagged in all social posts' },
    { icon: Star, text: 'Dedicated Instagram Reel' },
    { icon: Handshake, text: 'First refusal on future seasons' },
  ];

  return (
    <section id="partnership" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Bold red background */}
      <div className="absolute inset-0 bg-wellness-red" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-black/10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-sm font-medium text-white/70 uppercase tracking-wider mb-4 block">
            Partner With Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-4">
            Align with trust.
          </h2>
          <p className="text-lg text-white/80">
            Associate your brand with clinical credibility and ethical standards.
          </p>
        </div>

        {/* Package Card */}
        <div className="max-w-3xl mx-auto reveal">
          <div className="bg-white rounded-3xl shadow-premium overflow-hidden">
            {/* Header */}
            <div className="bg-charcoal p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <span className="text-wellness-red text-sm font-medium uppercase tracking-wider">
                    Season 2 — Exclusive
                  </span>
                  <h3 className="font-serif text-3xl font-semibold mt-2">
                    Launch Sponsor
                  </h3>
                </div>
                <div className="text-left md:text-right">
                  <p className="font-serif text-5xl font-semibold text-wellness-red">
                    €2,500
                  </p>
                  <p className="text-white/60 text-sm">Full season</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="p-8">
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {packageFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-wellness-red/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon size={16} className="text-wellness-red" />
                    </div>
                    <span className="text-sm text-charcoal">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Production note */}
              <div className="bg-warm-stone/50 rounded-xl p-4 mb-8">
                <p className="text-sm text-muted-charcoal">
                  <strong className="text-charcoal">Produced by Experimental Media</strong> — 
                  Ireland's #1 independent podcast team.
                </p>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary w-full justify-center group"
              >
                Become a Sponsor
                <ArrowRight
                  size={16}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 reveal">
          <div className="flex items-center gap-2 text-white/70">
            <CheckCircle2 size={18} />
            <span className="text-sm">One sponsor per season</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <CheckCircle2 size={18} />
            <span className="text-sm">Full transparency</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <CheckCircle2 size={18} />
            <span className="text-sm">Brand alignment priority</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsorship;
