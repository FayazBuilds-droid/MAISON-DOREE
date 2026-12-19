import { useState } from 'react';
import { PRODUCTS, type Category, type Product } from '../data/products';
import { PastryCard3D } from './PastryCard3D';

const CATEGORIES: Category[] = ['All', 'Viennoiserie', 'Sourdough', 'Patisserie', 'Gift Boxes'];

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function ProductGrid({ onAddToCart, onInspect }: ProductGridProps) {
  const [active, setActive] = useState<Category>('All');

  const filtered =
    active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <section id="collection" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8a55d]">
              02 · Daily Bake E-Commerce
            </span>
            <h2 className="mt-4 font-serif font-light text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[0.95] tracking-[-0.02em] text-[#f8f1e6]">
              From the Morning
              <span className="italic text-[#e5be82]"> Hearth.</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-[#120d0a]/75 backdrop-blur-xl p-1.5 w-fit"
            role="tablist"
            aria-label="Filter bakery categories"
          >
            {CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-full text-[11px] font-mono tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#d8a55d] text-[#0b0806] font-bold shadow-[0_6px_20px_rgba(216,165,93,0.28)]'
                      : 'text-[#b5a594] hover:text-[#f8f1e6] hover:bg-white/6'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Interactive Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product) => (
            <PastryCard3D
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onInspect={onInspect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
