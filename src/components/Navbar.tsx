import { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Showcase', href: '#top' },
  { label: 'Craft', href: '#atelier' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Menu', href: '#collection' },
  { label: 'Gifting', href: '#gifting' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3.5' : 'py-6'
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Maison Dorée Home"
        >
          <span className="h-8 w-8 rounded-full border border-[#d8a55d]/45 flex items-center justify-center bg-[#140f0c]/70 backdrop-blur-md transition-colors group-hover:border-[#d8a55d]">
            <span className="font-serif italic text-[17px] leading-none text-[#d8a55d] pr-[1px]">
              D
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-serif tracking-[0.22em] text-sm sm:text-[15px] uppercase text-[#f5ede1]">
              Maison Dorée
            </span>
            <span className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#a89989] -mt-0.5">
              Est. 2018 · Paris &amp; Kochi
            </span>
          </div>
        </a>

        {/* Desktop Glass Nav Pill */}
        <nav
          className={`hidden md:flex items-center gap-1 rounded-full px-2 py-1.5 border transition-all duration-500 ${
            scrolled
              ? 'bg-[#120d0a]/82 border-[#d8a55d]/22 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'bg-[#120d0a]/45 border-white/10 backdrop-blur-md'
          }`}
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs tracking-[0.16em] uppercase text-[#d8ccbd] hover:text-[#f8f1e5] hover:bg-white/8 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="group relative flex items-center gap-2.5 rounded-full px-4 py-2 border border-[#d8a55d]/35 bg-[#16100c]/75 backdrop-blur-xl hover:border-[#d8a55d] hover:bg-[#1f1610] transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#d8a55d] transition-transform group-hover:scale-110" />
            <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#f5ede1]">
              Bag
            </span>
            <span
              className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-mono font-bold transition-all ${
                cartCount > 0
                  ? 'bg-[#d8a55d] text-[#0b0806]'
                  : 'bg-white/10 text-[#a89989]'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden h-9 w-9 rounded-full border border-white/15 bg-[#16100c]/75 backdrop-blur-md flex items-center justify-center text-[#f5ede1]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-5 mt-3 rounded-2xl border border-[#d8a55d]/25 bg-[#120d0a]/95 backdrop-blur-2xl p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-xs tracking-[0.18em] uppercase text-[#e7dccd] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
