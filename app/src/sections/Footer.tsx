import { useEffect, useRef } from 'react';
import { Instagram, Mail, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Instagram',
      icon: <Instagram size={20} />,
      url: 'https://instagram.com/itslaurenoreilly',
    },
    {
      name: 'TikTok',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      ),
      url: 'https://tiktok.com',
    },
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer content reveal
      const elements = contentRef.current?.querySelectorAll('.footer-col');
      if (elements) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Social icons pop
      const socialIcons = contentRef.current?.querySelectorAll('.social-icon');
      if (socialIcons) {
        gsap.fromTo(
          socialIcons,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: socialIcons[0],
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-white text-charcoal border-t border-charcoal/10">
      {/* Main Footer */}
      <div ref={contentRef} className="section-container py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2 footer-col">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#');
              }}
              className="flex items-center gap-3 mb-6 group"
            >
              <div className="w-12 h-12 rounded-full bg-wellness-red flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <span className="text-white font-serif text-xl font-semibold">LO</span>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-charcoal">Lauren O'Reilly</p>
              </div>
            </a>
            <p className="text-muted-charcoal leading-relaxed mb-6 max-w-sm">
              Pharmacist. Speaker. Trusted voice in health & wellness. Helping brands and audiences navigate health
              with clarity.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon w-10 h-10 rounded-lg bg-wellness-red flex items-center justify-center text-white hover:bg-wellness-red-hover transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="font-medium text-charcoal mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('#about')}
                  className="text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#work')}
                  className="text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#services')}
                  className="text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#book')}
                  className="text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  Book Lauren
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="font-medium text-charcoal mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@itslaurenoreilly.com"
                  className="flex items-center gap-2 text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1"
                >
                  <Mail size={18} />
                  <span className="text-sm">hello@itslaurenoreilly.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/itslaurenoreilly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1"
                >
                  <Instagram size={18} />
                  <span className="text-sm">@itslaurenoreilly</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wellnessscriptpod.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-charcoal hover:text-wellness-red transition-all duration-300 hover:translate-x-1"
                >
                  <ExternalLink size={18} />
                  <span className="text-sm">The Wellness Script</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal/10">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-charcoal">{currentYear} Lauren O'Reilly. All rights reserved.</p>
            <a
              href="https://freemi.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 opacity-85 hover:opacity-100 transition-opacity duration-200"
            >
              <span
                className="inline-flex items-center justify-center flex-shrink-0"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 9,
                  background: 'linear-gradient(135deg, #C1122F, #A10E27)',
                  boxShadow: '0 3px 10px rgba(193,18,47,0.3)',
                }}
              >
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', display: 'block' }} />
              </span>
              <span style={{ lineHeight: 1.2 }}>
                <span className="block text-muted-charcoal/60" style={{ fontSize: '0.7rem', letterSpacing: '0.03em' }}>Powered by</span>
                <span className="block font-bold text-wellness-red" style={{ fontSize: '0.92rem', letterSpacing: '-0.01em' }}>Freemi.ai</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
