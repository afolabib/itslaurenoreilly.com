import { useState } from 'react';
import { Send, Instagram, Mail, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enquiryType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const enquiryTypes = [
    { value: 'partnership', label: 'Partnership' },
    { value: 'sponsorship', label: 'Sponsorship' },
    { value: 'guest', label: 'Guest Application' },
    { value: 'general', label: 'General' },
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
    setFormData({ name: '', email: '', enquiryType: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-soft-ivory" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-wellness-red/5" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-4">
            Let's connect.
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-3 reveal">
            <div className="bg-white rounded-3xl p-8 shadow-soft">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-wellness-red flex items-center justify-center mx-auto mb-6">
                    <MessageSquare size={28} className="text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-muted-charcoal">We'll be in touch soon.</p>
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
                      className="form-input"
                      placeholder="Your name"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="your@email.com"
                    />
                  </div>

                  <select
                    name="enquiryType"
                    value={formData.enquiryType}
                    onChange={handleChange}
                    required
                    className="form-input appearance-none cursor-pointer"
                  >
                    <option value="">Enquiry type</option>
                    {enquiryTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="form-input resize-none"
                    placeholder="Your message..."
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} className="mr-2" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 reveal">
            <div className="space-y-4">
              <a
                href="mailto:lauren@wellnessscriptpod.com"
                className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-xs hover:shadow-soft transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-wellness-red flex items-center justify-center">
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-charcoal">Email</p>
                  <p className="font-medium text-charcoal">lauren@wellnessscriptpod.com</p>
                </div>
              </a>

              <a
                href="https://instagram.com/itslaurenoreilly"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-xs hover:shadow-soft transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Instagram size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-charcoal">Instagram</p>
                  <p className="font-medium text-charcoal">@itslaurenoreilly</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
