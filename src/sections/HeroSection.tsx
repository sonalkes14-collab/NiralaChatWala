import { useRef, useLayoutEffect } from 'react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const bg = bgRef.current;
    if (!section || !headline || !bg) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline();
      
      tl.fromTo(bg, 
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }
      );

      const lines = headline.querySelectorAll('.headline-line');
      tl.fromTo(lines,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
        '-=0.6'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set(lines, { y: 0, opacity: 1 });
            gsap.set(bg, { scale: 1, y: 0 });
          }
        }
      });

      // EXIT phase (70%-100%)
      scrollTl.fromTo(lines,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bg,
        { scale: 1, y: 0 },
        { scale: 1.08, y: '-6vh', ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-10">
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img 
          src="/hero_night_street.jpg" 
          alt="Night street scene"
          className="w-full h-full object-cover img-warm-mono"
        />
        <div className="vignette" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
        {/* Headline */}
        <div ref={headlineRef} className="text-center" style={{ marginTop: '2vh' }}>
          <div className="headline-line headline-xl text-[#F4F1EA]">INDIA'S</div>
          <div className="headline-line headline-xl text-[#F4F1EA]">FAVOURITE</div>
          <div className="headline-line headline-xl text-[#F4F1EA]">STREET FOOD</div>
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="absolute bottom-[4.5vh] left-[4vw] z-10">
        <span className="micro-text text-[#B9B2A6]">Est. 1987 • Aloo Tikki Specialists</span>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-[4.5vh] right-[4vw] z-10">
        <span className="micro-text text-[#B9B2A6]">Scroll</span>
      </div>
    </section>
  );
}
