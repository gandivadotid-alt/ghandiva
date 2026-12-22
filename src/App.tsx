import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  COLORWAY_VARIANTS,
  type AppRoute,
  type BagSize,
  type CartItem,
} from './data/catalog';
import { WaveMeshCanvas } from './components/WaveMeshCanvas';
import { StudioHeader } from './components/StudioHeader';
import { StudioFooter } from './components/StudioFooter';
import { CartDrawer } from './components/CartDrawer';
import { ShowcasePage } from './pages/ShowcasePage';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'tasstudio_cart_v1';
const WISHLIST_STORAGE_KEY = 'tasstudio_wishlist_v1';

function readInitialRoute(): AppRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'catalog' || hash === 'semua-produk') return 'catalog';
  if (hash === 'about' || hash === 'tentang-kami') return 'about';
  if (hash === 'contact' || hash === 'kontak') return 'contact';
  return 'showcase';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(readInitialRoute);
  const [activeColorIndex, setActiveColorIndex] = useState<number>(0);
  const [activeProductIndex, setActiveProductIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<'prev' | 'next'>('next');
  const [selectedSize, setSelectedSize] = useState<BagSize>('12L');
  const [showDetail, setShowDetail] = useState<boolean>(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Smooth dual-layer gradient backdrop crossfade
  const [backdropA, setBackdropA] = useState(COLORWAY_VARIANTS[0].theme.bgGradient);
  const [backdropB, setBackdropB] = useState(COLORWAY_VARIANTS[0].theme.bgGradient);
  const [showB, setShowB] = useState(false);

  const variant = COLORWAY_VARIANTS[activeColorIndex];
  const nextProduct = CATALOG_PRODUCTS[(activeProductIndex + 1) % CATALOG_PRODUCTS.length];
  const nextProductImg = nextProduct.getImage(variant);
  const nextBagPreview = {
    title: nextProduct.getTitle(variant),
    imageSrc: nextProductImg.src,
    imageAlt: nextProductImg.alt,
  };

  // Preload colorway & bag model images for smooth transitions
  useEffect(() => {
    COLORWAY_VARIANTS.forEach((v) => {
      [v.heroSrc, v.selempangSrc, v.ranselSrc, v.briefcaseSrc].forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  // Sync URL hash with route
  useEffect(() => {
    const onHashChange = () => setActiveRoute(readInitialRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Persist cart & wishlist
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  // Sync body background color for overscroll
  useEffect(() => {
    document.body.style.backgroundColor = variant.theme.studioDeep;
  }, [variant.theme.studioDeep]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const handleNavigate = (route: AppRoute) => {
    setActiveRoute(route);
    if (route === 'showcase') {
      setShowDetail(false);
    }
    const hashMap: Record<AppRoute, string> = {
      showcase: '#showcase',
      catalog: '#semua-produk',
      about: '#tentang-kami',
      contact: '#kontak',
    };
    window.history.replaceState(null, '', hashMap[route]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectColorway = (index: number, direction?: 'prev' | 'next') => {
    const nextIndex = (index + COLORWAY_VARIANTS.length) % COLORWAY_VARIANTS.length;
    if (nextIndex === activeColorIndex) return;
    setSlideDirection(direction ?? (nextIndex < activeColorIndex ? 'prev' : 'next'));
    const nextGradient = COLORWAY_VARIANTS[nextIndex].theme.bgGradient;
    if (!showB) {
      setBackdropB(nextGradient);
      setShowB(true);
    } else {
      setBackdropA(nextGradient);
      setShowB(false);
    }
    setActiveColorIndex(nextIndex);
  };

  const handleAddToCart = (payload: {
    productId: string;
    title: string;
    size: string;
    price: number;
    imageSrc: string;
  }) => {
    const key = `${payload.productId}__${variant.id}__${payload.size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: payload.productId,
          title: payload.title,
          colorwayId: variant.id,
          colorwayName: variant.name,
          size: payload.size,
          price: payload.price,
          imageSrc: payload.imageSrc,
          quantity: 1,
        },
      ];
    });
    showToast(`${payload.title} · ${variant.name} (${payload.size}) ditambahkan ke keranjang`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => setCart([]);

  const activeProduct = CATALOG_PRODUCTS[activeProductIndex] || CATALOG_PRODUCTS[0];
  const wishlistKey = `${activeRoute === 'about' ? 'atelier' : activeProduct.id}_${variant.id}`;
  const isWishlisted = wishlist.includes(wishlistKey);

  const handleToggleWishlist = () => {
    const label = activeRoute === 'about' ? variant.name : `${activeProduct.getTitle(variant)} (${variant.name})`;
    setWishlist((prev) => {
      const exists = prev.includes(wishlistKey);
      if (exists) {
        showToast(`${label} dihapus dari favorit`);
        return prev.filter((k) => k !== wishlistKey);
      }
      showToast(`${label} disimpan ke favorit`);
      return [...prev, wishlistKey];
    });
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        showToast('Tautan halaman berhasil disalin');
        return;
      }
    } catch {
      // fall through
    }
    showToast(`TAS TNG — Koleksi Tas ${variant.name}`);
  };

  const handleInstagram = () => {
    showToast('Ikuti @tastng.id di Instagram untuk edisi terbaru');
  };

  const handleCycleNextBag = () => {
    setSlideDirection('next');
    setActiveProductIndex((prev) => (prev + 1) % CATALOG_PRODUCTS.length);
  };

  const handleOpenToteDetail = () => {
    setActiveProductIndex(0);
    setActiveRoute('showcase');
    setShowDetail(true);
    window.history.replaceState(null, '', '#showcase');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const themeVars = {
    '--studio-glass': variant.theme.glassBg,
    '--studio-glass-strong': variant.theme.glassStrongBg,
    '--studio-accent-soft': variant.theme.accentSoft,
    '--studio-deep': variant.theme.studioDeep,
    '--studio-accent': variant.theme.accentText,
  } as CSSProperties;

  return (
    <div
      data-theme={variant.id}
      style={themeVars}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden px-gutter-lg py-gutter-lg lg:px-page-margin lg:py-gutter-xl"
    >
      {/* Primary & secondary fixed backdrop layers for 700ms gradient crossfade */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ backgroundImage: backdropA }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-out ${
          showB ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundImage: backdropB }}
      />

      {/* 3D Studio Vignette & Volumetric Glow Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-t from-black/45 via-transparent to-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="h-[680px] w-[680px] rounded-full blur-3xl transition-colors duration-700 ease-out"
          style={{ backgroundColor: variant.theme.glowOuter }}
        />
        <div
          className="absolute h-[340px] w-[340px] -translate-y-8 rounded-full blur-2xl transition-colors duration-700 ease-out"
          style={{ backgroundColor: variant.theme.glowInner }}
        />
      </div>

      {/* Animated 3D Wireframe Ribbon Wave Mesh */}
      <WaveMeshCanvas theme={variant.theme} />

      {/* Top Navigation */}
      <StudioHeader
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        activeColorName={variant.name}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        wishlistActive={isWishlisted}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Active Route View */}
      {activeRoute === 'showcase' && (
        <ShowcasePage
          activeColorIndex={activeColorIndex}
          activeProductIndex={activeProductIndex}
          onSelectColorway={handleSelectColorway}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          onAddToCart={handleAddToCart}
          showDetail={showDetail}
          onToggleDetail={setShowDetail}
          slideDirection={slideDirection}
        />
      )}

      {activeRoute === 'catalog' && (
        <CatalogPage
          activeColorIndex={activeColorIndex}
          onSelectColorway={(idx) => handleSelectColorway(idx)}
          onAddToCart={handleAddToCart}
          onOpenToteDetail={handleOpenToteDetail}
        />
      )}

      {activeRoute === 'about' && (
        <AboutPage
          activeColorIndex={activeColorIndex}
          onSelectColorway={(idx) => handleSelectColorway(idx)}
          onNavigate={handleNavigate}
        />
      )}

      {activeRoute === 'contact' && (
        <ContactPage activeColorName={variant.name} onSubmitted={showToast} />
      )}

      {/* Bottom Footer Row */}
      <StudioFooter
        onNavigate={handleNavigate}
        onShare={handleShare}
        onInstagram={handleInstagram}
        nextBagPreview={activeRoute === 'showcase' && !showDetail ? nextBagPreview : undefined}
        onCycleNextBag={
          activeRoute === 'showcase' && !showDetail ? handleCycleNextBag : undefined
        }
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up studio-accent-text fixed bottom-gutter-lg left-1/2 z-50 inline-flex max-w-[92vw] -translate-x-1/2 items-center gap-gutter-sm rounded-full bg-white px-gutter-lg py-gutter-sm shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate font-label text-label-lg">{toast}</span>
        </div>
      )}
    </div>
  );
}
