import { useRef, useLayoutEffect } from 'react';

export default function CollageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImgRef = useRef<HTMLDivElement>(null);
  const rightTopImgRef = useRef<HTMLDivElement>(null);
  const rightBottomImgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);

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
      scrollTl.fromTo(leftImgRef.current,
        { x: '-70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(rightTopImgRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(rightBottomImgRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(headlineRef.current,
        { scale: 0.85, opacity: 0, y: '6vh' },
        { scale: 1, opacity: 1, y: 0, ease: 'power2.out' },
        0.08
      );

      scrollTl.fromTo(paragraphRef.current,
        { y: '-6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(leftImgRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo([rightTopImgRef.current, rightBottomImgRef.current],
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(headlineRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.06, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(paragraphRef.current,
        { y: 0, opacity: 1 },
        { y: '-4vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-[60] bg-[#0B0B0C]">
      {/* Left Image */}
      <div 
        ref={leftImgRef}
        className="absolute left-0 top-0 h-full"
        style={{ width: '62vw' }}
      >
        <img 
          src="/collage_left_panipuri.jpg" 
          alt="Pani puri"
          className="w-full h-full object-cover img-warm-mono"
        />
      </div>

      {/* Right Top Image */}
      <div 
        ref={rightTopImgRef}
        className="absolute right-0 top-0"
        style={{ width: '38vw', height: '50vh' }}
      >
        <img 
          src="/collage_right_top_serving.jpg" 
          alt="Serving chaat"
          className="w-full h-full object-cover img-warm-mono"
        />
      </div>

      {/* Right Bottom Image */}
      <div 
        ref={rightBottomImgRef}
        className="absolute right-0 bottom-0"
        style={{ width: '38vw', height: '50vh' }}
      >
        <img 
          src="/collage_right_bottom_dish.jpg" 
          alt="Dahi bhalla"
          className="w-full h-full object-cover img-warm-mono"
        />
      </div>

      {/* Headline */}
      <div 
        ref={headlineRef}
        className="absolute z-10"
        style={{ left: '56vw', top: '50%', transform: 'translate(-50%, -50%)' }}
      >
        <div className="headline-xl text-[#F4F1EA] text-left">THE TASTE</div>
        <div className="headline-xl text-[#F4F1EA] text-left">OF...</div>
      </div>

      {/* Paragraph */}
      <div 
        ref={paragraphRef}
        className="absolute right-[3vw] top-[6vh] z-10"
        style={{ width: 'min(30vw, 340px)' }}
      >
        <p className="body-text text-[#F4F1EA]">
          From the first crunch to the last lick of chutney—every plate is a scene.
        </p>
      </div>
    </section>
  );
}
