import { useRef, useLayoutEffect } from 'react';

export default function AlooTikkiSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(headlineRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(paragraphRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(ctaRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1.1, y: '8vh' },
        { scale: 1, y: 0, ease: 'power2.out' },
        0
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-35vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(paragraphRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1, y: 0 },
        { scale: 1.06, y: '-6vh', ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-20">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img 
          src="/tikki_closeup.jpg" 
          alt="Aloo Tikki closeup"
          className="w-full h-full object-cover img-warm-mono"
        />
        <div className="vignette" />
      </div>

      {/* Giant Headline */}
      <div 
        ref={headlineRef}
        className="absolute left-[6vw] top-1/2 -translate-y-1/2 z-10"
        style={{ width: '90vw' }}
      >
        <div className="headline-xl text-[#F4F1EA]">ALOO</div>
        <div className="headline-xl text-[#F4F1EA]">TIKKI</div>
      </div>

      {/* Paragraph Block */}
      <div 
        ref={paragraphRef}
        className="absolute right-[6vw] top-[10vh] z-10"
        style={{ width: 'min(28vw, 380px)' }}
      >
        <p className="body-text text-[#F4F1EA] mb-4">
          Crisp outside. Cloud inside. Served with chutneys, spices, and a legacy of late-night cravings.
        </p>
        <div className="hairline" />
      </div>

      {/* CTA */}
      <div 
        ref={ctaRef}
        className="absolute right-[6vw] bottom-[10vh] z-10"
      >
        <button className="flex items-center gap-2 group cursor-pointer">
          <span className="w-2 h-2 rounded-full bg-crimson" />
          <span className="micro-text text-[#F4F1EA] group-hover:text-[#B92330] transition-colors">
            See the menu
          </span>
        </button>
      </div>
    </section>
  );
}
