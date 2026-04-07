import { Mic } from 'lucide-react';

const GuestExperts = () => {
  const season2Guests = [
    { name: 'Tom Coleman', title: 'Sleep Coach' },
    { name: "Emer O'Driscoll", title: "Women's Health Dietitian" },
    { name: 'Dr Bronagh Keane', title: 'Dentist' },
    { name: 'Elle Kelly', title: 'Period Recovery Specialist' },
    { name: "Niall O'Murchu", title: 'Breathwork Practitioner' },
  ];

  const season1Guests = [
    { name: 'Ciara McNulty', title: 'Registered Dietitian' },
    { name: 'Dr Sonja Bobart', title: 'GP' },
    { name: 'Angela Burke', title: 'Career Consultant' },
    { name: 'Emma Dowling', title: 'Fitness Specialist' },
    { name: 'Claire Fullam', title: 'Clinical Trichologist' },
  ];

  return (
    <section id="guests" className="py-20 lg:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-soft-ivory" />
      <div className="absolute top-0 left-0 w-1/3 h-full bg-wellness-red/5" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            Expert Guests
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-4">
            Learn from the best.
          </h2>
        </div>

        {/* Season 2 */}
        <div className="mb-12 reveal">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="px-4 py-2 bg-wellness-red text-white rounded-full text-sm font-medium">
              Season 2 — Now Streaming
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {season2Guests.map((guest, index) => (
              <div
                key={guest.name}
                className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-xs hover:shadow-soft transition-all hover:-translate-y-1 reveal"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="w-10 h-10 rounded-full bg-wellness-red flex items-center justify-center flex-shrink-0">
                  <Mic size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-medium text-charcoal">{guest.name}</p>
                  <p className="text-xs text-muted-charcoal">{guest.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-12 reveal">
          <div className="w-16 h-px bg-black/10" />
          <span className="text-sm text-muted-charcoal">Season 1</span>
          <div className="w-16 h-px bg-black/10" />
        </div>

        {/* Season 1 */}
        <div className="flex flex-wrap justify-center gap-4 reveal">
          {season1Guests.map((guest) => (
            <div
              key={guest.name}
              className="flex items-center gap-3 px-5 py-3 bg-warm-stone/50 rounded-xl"
            >
              <div className="w-8 h-8 rounded-full bg-muted-charcoal/20 flex items-center justify-center flex-shrink-0">
                <Mic size={14} className="text-muted-charcoal" />
              </div>
              <div>
                <p className="text-sm font-medium text-charcoal">{guest.name}</p>
                <p className="text-xs text-soft-grey">{guest.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuestExperts;
