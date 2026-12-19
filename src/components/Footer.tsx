import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="relative z-10 mt-16 border-t border-white/10 bg-[#080604]/90 backdrop-blur-lg overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Newsletter */}
          <div className="md:col-span-5">
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#d8a55d]">
              Morning Dispatch
            </span>
            <h3 className="mt-3 font-serif text-3xl text-[#f8f1e6] leading-tight">
              First word on seasonal bakes &amp; weekend tarts.
            </h3>

            {joined ? (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-mono text-emerald-400">
                <Check className="w-4 h-4" />
                Subscribed — see you at sunrise.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex items-center gap-2 max-w-[400px]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 h-11 rounded-full bg-white/[0.04] border border-white/14 px-5 text-xs text-[#f5ede1] placeholder:text-[#786b5e] focus:outline-none focus:border-[#d8a55d]/65 transition-colors"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-full bg-[#d8a55d] hover:bg-[#e8bd7b] text-[#0b0806] text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1.5"
                >
                  Join
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Locations & Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8f8072] mb-4">
                Navigate
              </p>
              <ul className="space-y-2.5 text-[#cbbca9]">
                <li><a href="#atelier" className="hover:text-[#e5be82] transition-colors">The Atelier</a></li>
                <li><a href="#collection" className="hover:text-[#e5be82] transition-colors">Daily Bake</a></li>
                <li><a href="#loupe" className="hover:text-[#e5be82] transition-colors">Specimen Loupe</a></li>
                <li><a href="#gifting" className="hover:text-[#e5be82] transition-colors">Gift Folio Boxes</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8f8072] mb-4">
                Bakehouse Hours
              </p>
              <ul className="space-y-2.5 text-[#cbbca9]">
                <li>Tue – Fri · 06:30 – 18:00</li>
                <li>Sat – Sun · 07:00 – 19:00</li>
                <li className="text-[#8f8072]">Mon · Starter Rest</li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8f8072] mb-4">
                Flagship
              </p>
              <p className="text-[#cbbca9] leading-relaxed">
                14 Rue des Artisans
                <br />
                Fort Kochi &amp; Paris
                <br />
                <span className="text-[#d8a55d] mt-1 block">hello@maisondoree.bake</span>
              </p>
            </div>
          </div>
        </div>

        {/* Giant Watermark Brand Wordmark */}
        <div className="pt-10 pb-4 select-none pointer-events-none">
          <p className="font-serif font-light text-center tracking-[0.14em] uppercase text-[clamp(3.6rem,16vw,13.5rem)] leading-[0.82] bg-gradient-to-b from-[#e5be82]/22 via-[#d8a55d]/8 to-transparent bg-clip-text text-transparent">
            Dorée
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 font-mono text-[10px] tracking-[0.18em] uppercase text-[#75685b]">
          <span>© 2026 Maison Dorée · Artisanal Bakery</span>
          <span>Frontpage Preview · 3D WebGL + Scroll Choreography</span>
        </div>
      </div>
    </footer>
  );
}
