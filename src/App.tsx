import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { PastryShowcaseReel } from './components/PastryShowcaseReel';
import { MaskTextReveal } from './components/MaskTextReveal';
import { CraftManifesto } from './components/CraftManifesto';
import { IngredientLedger } from './components/IngredientLedger';
import { ImpactStack } from './components/ImpactStack';
import { BakeryMenu } from './components/BakeryMenu';
import { GiftBoxShowcase } from './components/GiftBoxShowcase';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { Footer } from './components/Footer';
import type { Product } from './data/products';

export function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  // Silky Lenis momentum scroll for buttery forward & backward scrubbing
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#070605] text-[#f5ede1]">
      {/* Subtle Editorial Film Grain */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Minimal Floating Navbar */}
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      {/* Main Reference-Style Scroll Frontpage */}
      <main>
        {/* 1. Pinned 01–06 Signature Bake Slider with giant overlapping word */}
        <PastryShowcaseReel
          onAddToCart={(p) => addToCart(p, 1)}
          onInspect={(p) => setInspectedProduct(p)}
        />

        {/* 2. Word-by-word scroll-lit craft manifesto with inline macro photos */}
        <CraftManifesto />

        {/* 3. Giant masked typography revealing golden croissant crumb */}
        <MaskTextReveal />

        {/* 4. Scroll-driven six essentials list with glyph scramble animation */}
        <IngredientLedger />

        {/* 5. Stacked giant impact words over rising hearth photography */}
        <ImpactStack />

        {/* 6. Clean two-column architectural e-commerce bakery menu */}
        <BakeryMenu
          onAddToCart={(p) => addToCart(p, 1)}
          onInspect={(p) => setInspectedProduct(p)}
        />

        {/* 7. Signature Gifting Folio Showcase */}
        <GiftBoxShowcase onAddToCart={(p) => addToCart(p, 1)} />
      </main>

      <Footer />

      {/* Working Slide-Over Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={() => setCart([])}
      />

      {/* Quick-Inspect Product Detail Modal */}
      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddMultiple={(p, qty) => {
          addToCart(p, qty);
          setCartOpen(true);
        }}
      />
    </div>
  );
}

export default App;
