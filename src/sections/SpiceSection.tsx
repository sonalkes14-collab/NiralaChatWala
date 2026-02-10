import { useRef, useLayoutEffect } from 'react';

export default function SpiceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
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
        { scale: 1.18, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(captionRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1.1, opacity: 0.8 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(headlineRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.08, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(captionRef.current,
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
    <section ref={sectionRef} className="section-pinned z-[100]">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img 
          src="/chili_closeup.jpg" 
          alt="Chili closeup"
          className="w-full h-full object-cover img-warm-mono"
        />
        <div className="vignette" />
      </div>

      {/* Center Headline */}
      <div 
        ref={headlineRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center"
      >
        <div className="headline-xl text-[#F4F1EA]">SPICE</div>
        <div className="headline-xl text-[#F4F1EA]">SPICE</div>
      </div>

      {/* Bottom Caption */}
      <div 
        ref={captionRef}
        className="absolute left-1/2 bottom-[10vh] -translate-x-1/2 z-10"
      >
        <p className="body-text text-[#B9B2A6] text-center">
          Heat that builds. Flavor that stays.
        </p>
      </div>
    </section>
  );
}
