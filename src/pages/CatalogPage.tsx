import { useEffect, useState } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  COLORWAY_VARIANTS,
  formatRupiah,
  type CatalogProduct,
  type ProductCategory,
} from '../data/catalog';
import { ColorwaySwatches } from '../components/ColorwaySwatches';
import { SafeImage } from '../components/SafeImage';

interface CatalogPageProps {
  activeColorIndex: number;
  onSelectColorway: (index: number) => void;
  onAddToCart: (payload: {
    productId: string;
    title: string;
    size: string;
    price: number;
    imageSrc: string;
  }) => void;
  onOpenToteDetail: () => void;
}

type FilterKey = 'all' | ProductCategory;

const FILTER_OPTIONS: Array<{ id: FilterKey; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'tote', label: 'Tote' },
  { id: 'ransel', label: 'Ransel' },
  { id: 'briefcase', label: 'Briefcase' },
  { id: 'selempang', label: 'Selempang' },
];

export function CatalogPage({
  activeColorIndex,
  onSelectColorway,
  onAddToCart,
  onOpenToteDetail,
}: CatalogPageProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const variant = COLORWAY_VARIANTS[activeColorIndex];

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct]);

  const visibleProducts =
    filter === 'all'
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((p) => p.category === filter);

  const handleOpenDetail = (product: CatalogProduct) => {
    if (product.id === 'tote-eksekutif') {
      onOpenToteDetail();
    } else {
      setQuickViewProduct(product);
    }
  };

  return (
    <main className="animate-fade-up relative z-10 mx-auto my-auto flex w-full max-w-[1360px] flex-col gap-gutter-xl py-gutter-xl">
      {/* Page Header & Category Filters */}
      <div className="flex flex-col justify-between gap-gutter-lg lg:flex-row lg:items-end">
        <div className="flex flex-col gap-gutter-sm">
          <span className="studio-accent-soft font-mono text-mono-sm uppercase tracking-widest">
            KOLEKSI EKSEKUTIF 2026
          </span>
          <h1 className="text-balance font-display text-display-lg-mobile text-white lg:text-display-lg">
            Semua Produk Tas
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-md text-white/85">
            {variant.catalogSubtitle}
          </p>
        </div>

        <div className="flex flex-col items-start gap-gutter-md lg:items-end">
          {/* Colorway Switcher */}
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-label text-label-sm text-white/80">Warna:</span>
              <span className="font-label text-label-sm text-white">{variant.name}</span>
            </div>
            <ColorwaySwatches
              activeIndex={activeColorIndex}
              onSelect={onSelectColorway}
              size="md"
              ariaLabel="Pilih warna tema & tas"
            />
          </div>

          {/* Category Filter Chips */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter kategori tas"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-full px-gutter-md py-gutter-xs font-label text-label-sm transition-all duration-150 ${
                    active
                      ? 'studio-accent-text bg-white shadow-lg'
                      : 'studio-glass border border-white/15 text-white hover:brightness-110'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4-Card Executive Product Grid */}
      <section className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => {
          const img = product.getImage(variant);
          const title = product.getTitle(variant);
          const desc = product.getDescription(variant);

          return (
            <article
              key={product.id}
              className="studio-glass group flex flex-col justify-between gap-gutter-md rounded-lg border border-white/15 p-gutter-lg shadow-xl backdrop-blur-md transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="flex min-h-[28px] items-center justify-between gap-gutter-sm">
                <span className="studio-accent-soft font-mono text-mono-sm uppercase">
                  {product.capacityLabel}
                </span>
                {product.badge && (
                  <span
                    className={`rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm ${
                      product.badgeStyle === 'solid'
                        ? 'studio-accent-text bg-white'
                        : 'studio-glass-strong border border-white/20 text-white'
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleOpenDetail(product)}
                aria-label={`Lihat detail ${title}`}
                className="relative flex aspect-square w-full items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 h-4 w-32 -translate-x-1/2 rounded-full bg-black/55 blur-md"
                />
                <SafeImage
                  key={`${product.id}-${variant.id}`}
                  src={img.src}
                  alt={img.alt}
                  className="animate-fade-up relative h-4/5 w-4/5 object-contain garment-mask bag-3d-depth transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-display text-title-lg text-white">{title}</h2>
                <p className="font-body text-body-md text-white/80">{desc}</p>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm border-t border-white/15 pt-gutter-sm">
                <span className="whitespace-nowrap font-display text-title-md tabular-nums text-white">
                  {formatRupiah(product.price)}
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(product)}
                    className="studio-glass-strong whitespace-nowrap rounded-full border border-white/15 px-gutter-md py-gutter-xs font-label text-label-sm text-white transition-all hover:brightness-125"
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        productId: product.id,
                        title,
                        size: product.defaultSize,
                        price: product.price,
                        imageSrc: img.src,
                      })
                    }
                    className="studio-accent-text whitespace-nowrap rounded-full bg-white px-gutter-md py-gutter-xs font-label text-label-sm shadow-md transition-transform hover:scale-105 active:scale-95"
                  >
                    + Keranjang
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Quick Detail Modal for non-tote silhouettes */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${quickViewProduct.getTitle(variant)}`}
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setQuickViewProduct(null)}
          />
          <div className="animate-fade-up relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-lg border border-light-outline-variant/60 bg-light-surface text-light-on-surface shadow-2xl md:grid-cols-2">
            <div className="flex items-center justify-center p-gutter-xl" style={{ backgroundImage: variant.theme.bgGradient }}>
              <SafeImage
                src={quickViewProduct.getImage(variant).src}
                alt={quickViewProduct.getImage(variant).alt}
                className="aspect-square w-full max-w-[280px] object-contain garment-mask bag-3d-depth"
              />
            </div>

            <div className="flex flex-col justify-between gap-gutter-md p-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <span className="studio-accent-text font-mono text-mono-sm uppercase tracking-wider">
                    {quickViewProduct.capacityLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Tutup detail produk"
                    className="rounded-full p-1 text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <h2 className="font-display text-headline-md text-light-on-surface">
                  {quickViewProduct.getTitle(variant)}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {quickViewProduct.getDescription(variant)}
                </p>

                <ul className="mt-gutter-xs flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface">
                  <li className="flex items-center gap-gutter-xs">
                    <Check className="studio-accent-text h-4 w-4 shrink-0" />
                    <span>Material Cordura 600D Water-Repellent</span>
                  </li>
                  <li className="flex items-center gap-gutter-xs">
                    <Check className="studio-accent-text h-4 w-4 shrink-0" />
                    <span>Ritsleting YKK &amp; Jahitan Bartack Uji 12 kg</span>
                  </li>
                  <li className="flex items-center gap-gutter-xs">
                    <Check className="studio-accent-text h-4 w-4 shrink-0" />
                    <span>Garansi Resmi TAS TNG 2 Tahun</span>
                  </li>
                </ul>

                <div className="mt-gutter-xs flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Warna: {variant.name}
                  </span>
                </div>
                <ColorwaySwatches
                  activeIndex={activeColorIndex}
                  onSelect={onSelectColorway}
                  size="sm"
                />
              </div>

              <div className="flex items-center justify-between gap-gutter-md border-t border-light-outline-variant/60 pt-gutter-md">
                <span className="font-display text-title-lg tabular-nums text-light-on-surface">
                  {formatRupiah(quickViewProduct.price)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart({
                      productId: quickViewProduct.id,
                      title: quickViewProduct.getTitle(variant),
                      size: quickViewProduct.defaultSize,
                      price: quickViewProduct.price,
                      imageSrc: quickViewProduct.getImage(variant).src,
                    });
                    setQuickViewProduct(null);
                  }}
                  className="studio-accent-bg inline-flex items-center gap-gutter-xs rounded-full px-gutter-lg py-gutter-sm font-label text-label-lg text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>+ Keranjang</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
