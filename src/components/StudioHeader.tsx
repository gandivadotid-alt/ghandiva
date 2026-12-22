import { Heart, ShoppingCart } from 'lucide-react';
import type { AppRoute } from '../data/catalog';

interface StudioHeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  activeColorName: string;
  cartCount: number;
  onOpenCart: () => void;
  wishlistActive: boolean;
  onToggleWishlist: () => void;
}

export function StudioHeader({
  activeRoute,
  onNavigate,
  activeColorName,
  cartCount,
  onOpenCart,
  wishlistActive,
  onToggleWishlist,
}: StudioHeaderProps) {
  const navItems: Array<{ route: AppRoute; label: string }> = [
    { route: 'showcase', label: `Tas ${activeColorName}` },
    { route: 'catalog', label: 'Semua Produk' },
    { route: 'about', label: 'Tentang Kami' },
    { route: 'contact', label: 'Kontak' },
  ];
  return (
    <header className="relative z-20 mx-auto grid w-full max-w-[1360px] grid-cols-2 items-center gap-gutter-md lg:grid-cols-12">
      {/* Brand Mark */}
      <button
        type="button"
        onClick={() => onNavigate('showcase')}
        className="inline-flex w-fit items-center gap-gutter-sm rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-white lg:col-span-2"
      >
        <span className="studio-accent-text inline-flex h-10 min-w-10 shrink-0 items-center justify-center rounded-sm bg-white px-2 font-display text-label-lg font-bold tracking-wide shadow-lg">
          TNG
        </span>
      </button>

      {/* Centered Pill Navigation */}
      <nav
        aria-label="Navigasi Utama"
        className="order-3 col-span-2 flex justify-center lg:order-2 lg:col-span-8"
      >
        <div className="studio-glass inline-flex flex-wrap items-center justify-center gap-gutter-xs rounded-full border border-white/15 p-gutter-sm shadow-lg backdrop-blur-md sm:gap-gutter-sm">
          {navItems.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.route)}
                className={`whitespace-nowrap shrink-0 rounded-full px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider transition-all duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:px-gutter-lg sm:text-label-lg ${
                  isActive
                    ? 'studio-accent-text bg-white shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Right Utility Actions (Cart & Wishlist) */}
      <div className="order-2 flex items-center justify-end gap-gutter-sm lg:order-3 lg:col-span-2">
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Keranjang Belanja${cartCount > 0 ? `, ${cartCount} barang` : ''}`}
          className="studio-glass relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-150 ease-out hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="studio-accent-text absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 font-label text-label-sm tabular-nums shadow-md">
              {cartCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-label={wishlistActive ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
          aria-pressed={wishlistActive}
          className="studio-glass inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-150 ease-out hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Heart
            className="h-5 w-5 transition-transform duration-150"
            fill={wishlistActive ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  );
}
