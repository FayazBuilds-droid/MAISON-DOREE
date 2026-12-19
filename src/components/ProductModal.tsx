import { useEffect, useState } from 'react';
import { X, Plus, Minus, Clock, Sparkles } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddMultiple: (product: Product, qty: number) => void;
}

export function ProductModal({ product, onClose, onAddMultiple }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/78 backdrop-blur-md"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative z-10 w-full max-w-[920px] rounded-[32px] border border-[#d8a55d]/30 bg-[#120d0a] overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.85)] grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-[#0b0806]/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#d8ccbd] hover:text-[#f8f1e6] hover:border-[#d8a55d]/60 transition-colors cursor-pointer"
          aria-label="Close detail view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="md:col-span-6 relative min-h-[280px] md:min-h-[500px] bg-[#0a0705]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120d0a] via-transparent to-transparent md:hidden" />
        </div>

        {/* Details */}
        <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8a55d]">
              <Sparkles className="w-3.5 h-3.5" />
              {product.category} · {product.weight}
            </div>

            <h3 className="mt-3 font-serif text-3xl sm:text-4xl leading-[1.05] text-[#f8f1e6]">
              {product.name}
            </h3>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#9b8c7d] mt-1">
              {product.frenchSubtitle}
            </p>

            <p className="mt-5 text-sm leading-[1.75] text-[#b9aa99]">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {product.tastingNotes.map((n) => (
                <span
                  key={n}
                  className="text-[11px] text-[#e5be82] bg-[#d8a55d]/10 border border-[#d8a55d]/25 px-3 py-1 rounded-full"
                >
                  {n}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-[#c9b9a6]">
                <Clock className="w-3.5 h-3.5 text-[#d8a55d]" />
                <span>Bake Schedule: {product.bakeTime}</span>
              </div>
              <p className="text-[#958676] leading-relaxed">
                <strong className="text-[#bfb09e] font-medium">Ingredients:</strong>{' '}
                {product.ingredients}
              </p>
              <p className="text-[#8e7f70]">
                <strong className="text-[#b5a594] font-medium">Allergens:</strong>{' '}
                {product.allergens.join(', ')}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-white/15 bg-[#0b0806] h-12">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3.5 text-[#bfb09e] hover:text-[#f8f1e6] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-mono text-sm text-[#f8f1e6]">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="px-3.5 text-[#bfb09e] hover:text-[#f8f1e6] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddMultiple(product, qty);
                onClose();
              }}
              className="flex-1 h-12 rounded-full bg-[#d8a55d] hover:bg-[#e8bd7b] text-[#0b0806] text-xs font-semibold tracking-[0.16em] uppercase transition-all shadow-[0_12px_32px_rgba(216,165,93,0.25)] cursor-pointer"
            >
              Add to Bag · ${(product.price * qty).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
