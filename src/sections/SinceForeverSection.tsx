import { useRef, useLayoutEffect } from 'react';

export default function SinceForeverSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const microRef = useRef<HTMLDivElement>(null);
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
        { y: '70vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(microRef.current,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(captionRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1.08, opacity: 0.7 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-22vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(microRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(captionRef.current,
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0, ease: 'power2.in' },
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
    <section ref={sectionRef} className="section-pinned z-30">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full">
        <img 
          src="/cooking_scene.jpg" 
          alt="Cooking scene"
          className="w-full h-full object-cover img-warm-mono"
        />
        <div className="vignette" />
      </div>

      {/* Micro Label */}
      <div ref={microRef} className="absolute left-[4vw] top-[10vh] z-10">
        <span className="micro-text text-[#B9B2A6]">LEGACY</span>
      </div>

      {/* Center Headline */}
      <div 
        ref={headlineRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center"
      >
        <div className="headline-xl text-[#F4F1EA]">SINCE</div>
        <div className="headline-xl text-[#F4F1EA]">FOREVER</div>
      </div>

      {/* Bottom Caption */}
      <div 
        ref={captionRef}
        className="absolute left-1/2 bottom-[10vh] -translate-x-1/2 z-10 text-center"
        style={{ width: '70vw' }}
      >
        <p className="body-text text-[#B9B2A6]">
          Three generations. One recipe. Zero shortcuts.
        </p>
      </div>
    </section>
  );
}
