import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './sections/Header';
import Hero from './sections/Hero';
import CredibilityStrip from './sections/CredibilityStrip';
import AboutSnapshot from './sections/AboutSnapshot';
import Services from './sections/Services';
import FeaturedWork from './sections/FeaturedWork';
import Testimonials from './sections/Testimonials';
import PodcastConnect from './sections/PodcastConnect';
import Booking from './sections/Booking';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [scrollY, setScrollY] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smooth scroll handler
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      // Clean up all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-white overflow-x-hidden">
      <Header scrollY={scrollY} />
      <main>
        <Hero />
        <CredibilityStrip />
        <AboutSnapshot />
        <Services />
        <FeaturedWork />
        <Testimonials />
        <PodcastConnect />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
