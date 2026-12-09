import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  scrollY: number;
}

const Header = ({ scrollY }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = scrollY > 100;
  const isAtTop = scrollY < 10;

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Blog', href: '#blog' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isAtTop
          ? 'bg-white/95 backdrop-blur-md shadow-soft py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 rounded-full bg-wellness-red flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <span className="text-white font-serif text-lg font-semibold">LO</span>
            </div>
            <div className="hidden sm:block">
              <p className={`font-serif text-lg font-semibold leading-tight transition-colors ${isScrolled || isAtTop ? 'text-charcoal' : 'text-white'}`}>
                Lauren O'Reilly
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className={`text-sm font-medium transition-colors ${
                  isScrolled || isAtTop ? 'text-charcoal/70 hover:text-wellness-red' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('#book')}
              className={`px-6 py-3 font-medium text-sm rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                isScrolled || isAtTop
                  ? 'bg-wellness-red text-white hover:bg-wellness-red-hover'
                  : 'bg-white text-wellness-red hover:bg-white/90'
              }`}
            >
              Book Lauren
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors ${isScrolled || isAtTop ? 'text-charcoal' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-96 mt-6' : 'max-h-0'
          }`}
        >
          <nav className="flex flex-col gap-4 pb-6 bg-white/95 backdrop-blur-md rounded-2xl p-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-charcoal font-medium py-2 hover:text-wellness-red transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('#book')}
              className="btn-primary mt-2 text-center"
            >
              Book Lauren
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
