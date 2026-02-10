import { useRef, useLayoutEffect } from 'react';

export default function MouthMeltingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);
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
        { x: '-70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(paragraphRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1.12, y: '10vh' },
        { scale: 1, y: 0, ease: 'power2.out' },
        0
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-28vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(paragraphRef.current,
        { x: 0, opacity: 1 },
        { x: '16vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1, y: 0 },
        { scale: 1.07, y: '-6vh', ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-40">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img 
          src="/plated_tikki.jpg" 
          alt="Plated tikki"
          className="w-full h-full object-cover img-warm-mono"
        />
        <div className="vignette" />
      </div>

      {/* Giant Headline */}
      <div 
        ref={headlineRef}
        className="absolute left-[6vw] top-1/2 -translate-y-1/2 z-10"
      >
        <div className="headline-xl text-[#F4F1EA]">MOUTH</div>
        <div className="headline-xl text-[#F4F1EA]">MELTING</div>
      </div>

      {/* Paragraph Block */}
      <div 
        ref={paragraphRef}
        className="absolute right-[6vw] bottom-[10vh] z-10"
        style={{ width: 'min(34vw, 460px)' }}
      >
        <p className="body-text text-[#F4F1EA]">
          Golden crust. Soft center. Chutney that climbs into every crack. This is how tikki should taste.
        </p>
      </div>
    </section>
  );
}
