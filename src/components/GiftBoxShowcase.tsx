import { useState } from 'react';
import { Gift, Truck, Check, ArrowRight } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';

interface GiftBoxShowcaseProps {
  onAddToCart: (product: Product) => void;
}

const SLOTS = [
  'Tomorrow · 07:30 AM',
  'Tomorrow · 10:00 AM',
  'Weekend Brunch Box',
];

export function GiftBoxShowcase({ onAddToCart }: GiftBoxShowcaseProps) {
  const [slot, setSlot] = useState(SLOTS[0]);
  const [reserved, setReserved] = useState(false);

  const giftBox = PRODUCTS.find((p) => p.id === 'morning-ritual-box')!;

  const handleReserve = () => {
    onAddToCart(giftBox);
    setReserved(true);
    window.setTimeout(() => setReserved(false), 1800);
  };

  return (
    <section id="gifting" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[36px] border border-[#d8a55d]/28 bg-gradient-to-br from-[#17110d]/95 via-[#110c09]/95 to-[#0b0806]/95 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
          {/* Ambient gold glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#d8a55d]/14 blur-3xl"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image side */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[460px] overflow-hidden">
              <img
                src={giftBox.image}
                alt={giftBox.name}
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#110c09]/95 hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110c09] via-transparent to-transparent lg:hidden" />

              <div className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-[#0b0806]/78 backdrop-blur-md border border-[#d8a55d]/40 px-4 py-1.5">
                <Gift className="w-3.5 h-3.5 text-[#d8a55d]" />
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e5be82]">
                  Limited Folio Edition · 8 Pieces
                </span>
              </div>
            </div>

            {/* Copy & E-Commerce Controls */}
            <div className="lg:col-span-5 relative z-10 p-8 sm:p-12 flex flex-col justify-center">
              <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#d8a55d]">
                04 · Signature Gifting
              </span>
              <h2 className="mt-4 font-serif font-light text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.02] text-[#f8f1e6]">
                The Morning
                <span className="italic text-[#e5be82] block">Ritual Box.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-[15px] leading-[1.7] text-[#b4a493]">
                {giftBox.description}
              </p>

              {/* Included List */}
              <div className="mt-6 grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-[#d6c8b6]">
                <span>• 2× Butter Croissants</span>
                <span>• 2× Pain au Chocolat</span>
                <span>• 2× Cardamom Knots</span>
                <span>• 2× Pistachio Financiers</span>
              </div>

              {/* Delivery Slot Pills */}
              <div className="mt-8">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#958576] mb-3 flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-[#d8a55d]" />
                  Choose Dawn Courier Window
                </p>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-mono border transition-all cursor-pointer ${
                        slot === s
                          ? 'border-[#d8a55d] bg-[#d8a55d]/15 text-[#f8f1e6]'
                          : 'border-white/12 text-[#a89989] hover:border-white/30'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handleReserve}
                  className={`inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
                    reserved
                      ? 'bg-emerald-500 text-[#07150e]'
                      : 'bg-[#d8a55d] hover:bg-[#e8bd7b] text-[#0b0806] shadow-[0_12px_36px_rgba(216,165,93,0.28)]'
                  }`}
                >
                  {reserved ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      Reserve Box · $54
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <span className="text-[11px] font-mono text-[#9d8d7d]">
                  Wax-sealed · Handwritten card
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
