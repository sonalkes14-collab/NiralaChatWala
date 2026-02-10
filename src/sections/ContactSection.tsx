import { useRef, useLayoutEffect, useState } from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      const blocks = content.querySelectorAll('.animate-block');
      
      blocks.forEach((block) => {
        gsap.fromTo(block,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your enquiry! We will get back to you soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section ref={sectionRef} className="relative z-[130] bg-[#0B0B0C] min-h-screen">
      <div ref={contentRef} className="px-[4vw] py-[8vh]">
        {/* Visit Us Block */}
        <div className="animate-block grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left - Heading */}
          <div>
            <h2 className="headline-lg text-[#F4F1EA] mb-6">VISIT US</h2>
            <p className="body-text text-[#B9B2A6] max-w-md">
              Come experience the legacy of Nirala Chat Wala. 
              Where every plate tells a story of three generations.
            </p>
          </div>

          {/* Right - Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <MapPin className="w-5 h-5 text-[#B92330] flex-shrink-0 mt-1" />
              <div>
                <h3 className="micro-text text-[#F4F1EA] mb-2">ADDRESS</h3>
                <p className="body-text text-[#B9B2A6]">
                  Nirala Chat Wala<br />
                  Main Market, Near City Tower<br />
                  Delhi, India
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <Clock className="w-5 h-5 text-[#B92330] flex-shrink-0 mt-1" />
              <div>
                <h3 className="micro-text text-[#F4F1EA] mb-2">HOURS</h3>
                <p className="body-text text-[#B9B2A6]">
                  Mon – Sun: 4PM – 11PM
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex gap-4">
              <Phone className="w-5 h-5 text-[#B92330] flex-shrink-0 mt-1" />
              <div>
                <h3 className="micro-text text-[#F4F1EA] mb-2">PHONE</h3>
                <p className="body-text text-[#B9B2A6]">
                  +91 98765 43210
                </p>
              </div>
            </div>

            {/* Map Image */}
            <div className="mt-8">
              <img 
                src="/map_location.jpg" 
                alt="Location map"
                className="w-full max-w-sm rounded img-warm-mono"
              />
            </div>
          </div>
        </div>

        <div className="hairline mb-20" />

        {/* Catering & Form Block */}
        <div className="animate-block grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Catering Info */}
          <div>
            <h2 className="headline-lg text-[#F4F1EA] mb-6">CATERING<br />& EVENTS</h2>
            <p className="body-text text-[#B9B2A6] max-w-md mb-8">
              Planning a celebration? Let us bring the taste of Nirala to your event. 
              From weddings to corporate gatherings, we serve memories.
            </p>
            <button className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-crimson" />
              <span className="micro-text text-[#F4F1EA] group-hover:text-[#B92330] transition-colors">
                Order for pickup
              </span>
            </button>
          </div>

          {/* Right - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="micro-text text-[#B9B2A6] block mb-2">NAME</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-[rgba(244,241,234,0.25)] py-3 text-[#F4F1EA] body-text focus:outline-none focus:border-[#B92330] transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="micro-text text-[#B9B2A6] block mb-2">PHONE</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-[rgba(244,241,234,0.25)] py-3 text-[#F4F1EA] body-text focus:outline-none focus:border-[#B92330] transition-colors"
                  placeholder="Your phone number"
                  required
                />
              </div>

              <div>
                <label className="micro-text text-[#B9B2A6] block mb-2">MESSAGE</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full bg-transparent border-b border-[rgba(244,241,234,0.25)] py-3 text-[#F4F1EA] body-text focus:outline-none focus:border-[#B92330] transition-colors resize-none"
                  placeholder="Tell us about your event"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-4 px-8 py-4 bg-[#B92330] text-[#F4F1EA] micro-text hover:bg-[#d42d3d] transition-colors"
              >
                SEND ENQUIRY
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="animate-block mt-20 pt-8 border-t border-[rgba(244,241,234,0.1)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-[#F4F1EA] text-lg tracking-tight">NIRALA</span>
            </div>
            <p className="micro-text text-[#B9B2A6]">
              © Nirala Chat Wala. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="micro-text text-[#B9B2A6] hover:text-[#F4F1EA] transition-colors">INSTAGRAM</a>
              <a href="#" className="micro-text text-[#B9B2A6] hover:text-[#F4F1EA] transition-colors">FACEBOOK</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
