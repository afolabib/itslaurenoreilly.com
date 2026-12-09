import { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionContent } from '@/contexts/SiteContent';

gsap.registerPlugin(ScrollTrigger);

const Booking = () => {
  const cms = useSectionContent('Booking');
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    enquiryType: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const enquiryTypes = [
    { value: 'speaking', label: 'Speaking Engagement' },
    { value: 'media', label: 'Media Appearance' },
    { value: 'partnership', label: 'Brand Partnership' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'other', label: 'Other' },
  ];

  const budgetRanges = [
    { value: '', label: 'Budget Range (Optional)' },
    { value: 'under5k', label: 'Under €5,000' },
    { value: '5k-10k', label: '€5,000 - €10,000' },
    { value: '10k-25k', label: '€10,000 - €25,000' },
    { value: '25k+', label: '€25,000+' },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      company: '',
      enquiryType: '',
      budget: '',
      message: '',
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content reveal
      const contentElements = contentRef.current?.querySelectorAll('.reveal-item');
      if (contentElements) {
        gsap.fromTo(
          contentElements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Form reveal with scale
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: 60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Checklist items stagger
      const checklistItems = contentRef.current?.querySelectorAll('.checklist-item');
      if (checklistItems) {
        gsap.fromTo(
          checklistItems,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: checklistItems[0],
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="book" className="py-24 lg:py-32 relative bg-white overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-wellness-red/[0.02] rounded-r-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-wellness-red/[0.03] rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Left - Content */}
          <div ref={contentRef}>
            <div className="reveal-item">
              <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
                Book Lauren
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-tight mb-6">
                {cms.heading ?? "Let's work together."}
              </h2>
              <p className="text-lg text-muted-charcoal leading-relaxed mb-8">
                {cms.body ?? "Tell me about your project, event, or collaboration idea. I'll get back to you within 48 hours."}
              </p>
            </div>

            {/* What to expect */}
            <div className="space-y-4 reveal-item">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-4">What to expect</h3>
              {[
                'Initial response within 48 hours',
                'Discovery call if needed / preferred',
                'Custom proposal tailored to your needs',
                'Seamless collaboration from start to finish',
              ].map((item, index) => (
                <div key={index} className="checklist-item flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-wellness-red flex-shrink-0" />
                  <span className="text-muted-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div ref={formRef}>
            <div className="bg-white rounded-3xl p-8 shadow-premium border border-charcoal/10">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-wellness-red flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <CheckCircle2 size={28} className="text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">Message Sent!</h3>
                  <p className="text-muted-charcoal">Thank you for reaching out. I'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input transition-all duration-300 focus:shadow-lg focus:scale-[1.02]"
                      placeholder="Your name"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input transition-all duration-300 focus:shadow-lg focus:scale-[1.02]"
                      placeholder="your@email.com"
                    />
                  </div>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="form-input transition-all duration-300 focus:shadow-lg focus:scale-[1.02]"
                    placeholder="Company / Organisation"
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      required
                      className="form-input appearance-none cursor-pointer transition-all duration-300 focus:shadow-lg focus:scale-[1.02]"
                    >
                      <option value="">Type of enquiry</option>
                      {enquiryTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="form-input appearance-none cursor-pointer transition-all duration-300 focus:shadow-lg focus:scale-[1.02]"
                    >
                      {budgetRanges.map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="form-input resize-none transition-all duration-300 focus:shadow-lg focus:scale-[1.02]"
                    placeholder="Tell me about your project..."
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center disabled:opacity-70 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} className="mr-2" />
                        {cms.cta ?? 'Send Enquiry'}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
