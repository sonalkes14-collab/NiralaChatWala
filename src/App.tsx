import { useEffect } from 'react';
import './App.css';

// Components
import Navigation from './components/Navigation';

// Sections
import HeroSection from './sections/HeroSection';
import AlooTikkiSection from './sections/AlooTikkiSection';
import SinceForeverSection from './sections/SinceForeverSection';
import MouthMeltingSection from './sections/MouthMeltingSection';
import TitleSection from './sections/TitleSection';
import CollageSection from './sections/CollageSection';
import ChatSection from './sections/ChatSection';
import OldIsGoldSection from './sections/OldIsGoldSection';
import MadeWithLoveSection from './sections/MadeWithLoveSection';
import SpiceSection from './sections/SpiceSection';
import SweetSection from './sections/SweetSection';
import TangySection from './sections/TangySection';
import ContactSection from './sections/ContactSection';

// Type for ScrollTrigger instance
interface ScrollTriggerInstance {
  vars: {
    pin?: boolean;
  };
  start: number;
  end?: number;
}

function App() {
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st: ScrollTriggerInstance) => st.vars.pin)
        .sort((a: ScrollTriggerInstance, b: ScrollTriggerInstance) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      interface PinnedRange {
        start: number;
        end: number;
        center: number;
      }

      const pinnedRanges: PinnedRange[] = pinned.map((st: ScrollTriggerInstance) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              (r: PinnedRange) => value >= r.start - 0.08 && value <= r.end + 0.08
            );
            
            // If not in pinned section, allow free scroll
            if (!inPinned) return value;

            // Find nearest pinned center
            const target = pinnedRanges.reduce((closest: number, r: PinnedRange) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative bg-[#0B0B0C]">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Sections */}
      <main className="relative">
        <HeroSection />
        <AlooTikkiSection />
        <SinceForeverSection />
        <MouthMeltingSection />
        <TitleSection />
        <CollageSection />
        <ChatSection />
        <OldIsGoldSection />
        <MadeWithLoveSection />
        <SpiceSection />
        <SweetSection />
        <TangySection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
