import { GraduationCap, Radio, Instagram } from 'lucide-react';

const AboutLauren = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Bold red background section */}
      <div className="absolute inset-0 bg-wellness-red" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-black/10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <div className="reveal">
              <span className="text-sm font-medium text-white/70 uppercase tracking-wider mb-4 block">
                Your Host
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6">
                Lauren O'Reilly
              </h2>
              <p className="text-xl text-white/80 leading-relaxed mb-8">
                Pharmacist. Health communicator. Trusted voice.
              </p>
            </div>

            {/* Credentials - minimal */}
            <div className="flex flex-wrap gap-4 mb-8 reveal">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <GraduationCap size={18} className="text-white" />
                <span className="text-sm text-white">Qualified Pharmacist</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Radio size={18} className="text-white" />
                <span className="text-sm text-white">RTÉ Contributor</span>
              </div>
            </div>

            <p className="text-white/70 leading-relaxed mb-8 reveal">
              Known for a clear, kind, no-nonsense approach to health. 
              Making complex topics accessible without dumbing them down.
            </p>

            {/* Instagram CTA */}
            <a
              href="https://instagram.com/itslaurenoreilly"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-xl text-wellness-red font-medium transition-all hover:shadow-lg hover:-translate-y-1 reveal"
            >
              <Instagram size={20} />
              @itslaurenoreilly
            </a>
          </div>

          {/* Right - Image */}
          <div className="order-1 lg:order-2 relative reveal">
            <div className="relative">
              {/* Main image */}
              <div className="rounded-3xl overflow-hidden shadow-premium border-4 border-white/20">
                <img
                  src="/lauren-hero.jpg"
                  alt="Lauren O'Reilly"
                  className="w-full h-auto object-cover aspect-[3/4]"
                />
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutLauren;
