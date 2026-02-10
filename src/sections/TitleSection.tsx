import { useRef, useLayoutEffect } from 'react';

export default function TitleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const microRef = useRef<HTMLDivElement>(null);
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

      const lines = headlineRef.current?.querySelectorAll('.headline-line');

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(lines,
        { y: '80vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(microRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1.1, opacity: 0.8 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(lines,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(microRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1, y: 0 },
        { scale: 1.06, y: '-5vh', ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-50">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img 
          src="/stall_scene.jpg" 
          alt="Stall scene"
          className="w-full h-full object-cover img-warm-mono"
        />
        <div className="vignette" />
      </div>

      {/* Center Headline */}
      <div 
        ref={headlineRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center"
        style={{ width: 'min(90vw, 1200px)' }}
      >
        <div className="headline-line headline-xl text-[#F4F1EA]">NIRALA</div>
        <div className="headline-line headline-xl text-[#F4F1EA]">CHAT</div>
        <div className="headline-line headline-xl text-[#F4F1EA]">WALA</div>
      </div>

      {/* Bottom Micro */}
      <div 
        ref={microRef}
        className="absolute left-1/2 bottom-[10vh] -translate-x-1/2 z-10"
      >
        <span className="micro-text text-[#B9B2A6]">Pure Veg • Fresh Daily • City Outlets</span>
      </div>
    </section>
  );
}
