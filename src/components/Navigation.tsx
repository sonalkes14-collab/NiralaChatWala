import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    setMenuOpen(false);
    const sections = document.querySelectorAll('.section-pinned, section');
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Fixed Navigation */}
      <nav 
        className={`nav-fixed transition-all duration-500 ${
          scrolled ? 'bg-[rgba(11,11,12,0.9)] backdrop-blur-sm' : ''
        }`}
      >
        {/* Logo */}
        <div className="font-display font-bold text-[#F4F1EA] text-lg tracking-tight">
          NIRALA
        </div>

        {/* Menu Button */}
        <button 
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-2 group"
        >
          <span className="micro-text text-[#F4F1EA] group-hover:text-[#B92330] transition-colors">
            MENU
          </span>
          <div className="flex flex-col gap-1">
            <span className="w-5 h-[2px] bg-[#F4F1EA] group-hover:bg-[#B92330] transition-colors" />
            <span className="w-5 h-[2px] bg-[#F4F1EA] group-hover:bg-[#B92330] transition-colors" />
          </div>
          <span className="w-2 h-2 rounded-full bg-crimson" />
        </button>
      </nav>

      {/* Menu Overlay */}
      {menuOpen && (
        <div className="menu-overlay animate-in fade-in duration-300">
          <button 
            onClick={() => setMenuOpen(false)}
            className="absolute top-[4vh] right-[4vw] text-[#F4F1EA] hover:text-[#B92330] transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <nav className="flex flex-col items-center gap-8">
            {[
              { label: 'Story', index: 0 },
              { label: 'Menu', index: 1 },
              { label: 'Outlets', index: 4 },
              { label: 'Contact', index: 12 },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.index)}
                className="headline-lg text-[#F4F1EA] hover:text-[#B92330] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="absolute bottom-[4vh] left-1/2 -translate-x-1/2">
            <span className="micro-text text-[#B9B2A6]">
              Est. 1987 • Delhi, India
            </span>
          </div>
        </div>
      )}
    </>
  );
}
