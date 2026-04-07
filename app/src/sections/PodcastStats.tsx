import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Search, SkipForward, Eye } from 'lucide-react';

const PodcastStats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { icon: TrendingUp, value: 54, suffix: '%', label: 'More likely to buy' },
    { icon: Search, value: 64, suffix: '%', label: 'Search for products' },
    { icon: SkipForward, value: 15, suffix: '%', label: 'Skip rate vs 57% TV' },
    { icon: Eye, value: 69, suffix: '%', label: 'New product awareness' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-wellness-red/10" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            Why Podcast Ads Work
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-4">
            The power of trust.
          </h2>
          <p className="text-lg text-white/70">
            Host recommendations carry more weight than traditional ads.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center reveal"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-wellness-red flex items-center justify-center mx-auto mb-6">
                <stat.icon size={26} className="text-white" />
              </div>

              {/* Value */}
              <div className="mb-3">
                <span className="font-serif text-5xl md:text-6xl font-semibold text-white">
                  <AnimatedNumber value={stat.value} isVisible={isVisible} delay={index * 200} />
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <p className="text-white/70 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Animated Number Component
interface AnimatedNumberProps {
  value: number;
  isVisible: boolean;
  delay: number;
}

const AnimatedNumber = ({ value, isVisible, delay }: AnimatedNumberProps) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayValue(value);
          clearInterval(interval);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isVisible, value, delay]);

  return <>{displayValue}</>;
};

export default PodcastStats;
