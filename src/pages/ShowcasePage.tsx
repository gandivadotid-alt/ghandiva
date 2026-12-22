import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Backpack,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Laptop,
  Palette,
  Ruler,
  Shield,
  ShoppingBag,
  Sparkles,
  Verified,
  Wind,
  Ban,
  Images,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  COLORWAY_VARIANTS,
  SIZE_SPECS,
  formatRupiah,
  type BagSize,
  type ColorwayVariant,
} from '../data/catalog';
import { ColorwaySwatches } from '../components/ColorwaySwatches';
import { SafeImage } from '../components/SafeImage';

const PRODUCT_META: Record<
  string,
  { originalPrice: number; tagline: string; laptop: string }
> = {
  'tote-eksekutif': {
    originalPrice: 549000,
    tagline: 'Ringkas, kokoh, dan siap menemani harimu',
    laptop: 'Laptop 14"',
  },
  selempang: {
    originalPrice: 559000,
    tagline: 'Ringkas dan praktis untuk mobilitas cepat',
    laptop: 'Tablet / 11"',
  },
  'ransel-bisnis': {
    originalPrice: 729000,
    tagline: 'Kapasitas lega dengan kenyamanan ergonomis',
    laptop: 'Laptop 16"',
  },
  'briefcase-eksekutif': {
    originalPrice: 799000,
    tagline: 'Siluet terstruktur untuk rapat dan bisnis',
    laptop: 'Laptop 15"',
  },
};

interface ShowcasePageProps {
  activeColorIndex: number;
  activeProductIndex: number;
  onSelectColorway: (index: number, direction?: 'prev' | 'next') => void;
  selectedSize: BagSize;
  onSelectSize: (size: BagSize) => void;
  onAddToCart: (payload: {
    productId: string;
    title: string;
    size: string;
    price: number;
    imageSrc: string;
  }) => void;
  showDetail: boolean;
  onToggleDetail: (open: boolean) => void;
  slideDirection: 'prev' | 'next';
}

type DetailTabId = 'visual' | 'ukuran' | 'bahan' | 'perawatan';

export function ShowcasePage({
  activeColorIndex,
  activeProductIndex,
  onSelectColorway,
  selectedSize,
  onSelectSize,
  onAddToCart,
  showDetail,
  onToggleDetail,
  slideDirection,
}: ShowcasePageProps) {
  const variant: ColorwayVariant = COLORWAY_VARIANTS[activeColorIndex];
  const product = CATALOG_PRODUCTS[activeProductIndex] || CATALOG_PRODUCTS[0];
  const isTote = product.id === 'tote-eksekutif';
  const productImage = product.getImage(variant);
  const productMeta = PRODUCT_META[product.id] || PRODUCT_META['tote-eksekutif'];
  const sizeSpec = SIZE_SPECS[selectedSize];

  const displayHeadline = isTote ? variant.headline : product.getTitle(variant);
  const displayDescription = isTote ? variant.description : product.getDescription(variant);
  const displayTagline = isTote ? variant.tagline : productMeta.tagline;
  const displayPrice = isTote ? sizeSpec.price : product.price;
  const displayOriginalPrice = isTote ? sizeSpec.originalPrice : productMeta.originalPrice;
  const displayLaptop = isTote ? sizeSpec.laptop : productMeta.laptop;
  const displayCapacity = isTote ? selectedSize : product.defaultSize;
  const displayTitle = isTote ? 'Tas Kanvas TNG' : product.getTitle(variant);
  const activeKey = `${product.id}-${variant.id}`;

  // Track outgoing hero image for diagonal 3D slide-out/in animation
  const prevStateRef = useRef<{ key: string; src: string }>({
    key: activeKey,
    src: productImage.src,
  });
  const [ghostSrc, setGhostSrc] = useState<string | null>(null);
  const [animClass, setAnimClass] = useState<{ ghost: string; hero: string } | null>(null);
  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prev = prevStateRef.current;
    if (prev.key !== activeKey) {
      prevStateRef.current = { key: activeKey, src: productImage.src };
      setGhostSrc(prev.src);
      setAnimClass(
        slideDirection === 'prev'
          ? { ghost: 'anim-out-prev', hero: 'anim-in-prev' }
          : { ghost: 'anim-out-next', hero: 'anim-in-next' }
      );
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      animTimerRef.current = window.setTimeout(() => {
        setGhostSrc(null);
        setAnimClass(null);
      }, 500);
    }
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, [activeKey, productImage.src, slideDirection]);

  // Detail & Ukuran state
  const [activeTab, setActiveTab] = useState<DetailTabId>('visual');
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    setGalleryIndex(0);
  }, [activeKey]);

  useEffect(() => {
    if (!showDetail) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleDetail(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showDetail, onToggleDetail]);

  const galleryItems = [
    { src: productImage.src, alt: productImage.alt, caption: 'Tampak Depan' },
    ...variant.detailGallery,
  ];
  const currentGalleryItem = galleryItems[galleryIndex] || galleryItems[0];

  const handleBuy = () => {
    onAddToCart({
      productId: product.id,
      title: displayTitle,
      size: displayCapacity,
      price: displayPrice,
      imageSrc: productImage.src,
    });
  };

  if (showDetail) {
    return (
      <section
        aria-labelledby="detail-produk-heading"
        className="page-anim-in-right relative z-10 mx-auto my-auto flex w-full max-w-[1360px] flex-col gap-gutter-lg py-gutter-lg"
      >
        {/* Contextual Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onToggleDetail(false)}
            className="studio-glass inline-flex items-center gap-gutter-xs rounded-full border border-white/15 px-gutter-lg py-gutter-sm font-label text-label-lg text-white shadow-lg backdrop-blur-md transition-all duration-150 hover:-translate-x-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Showcase</span>
          </button>

          <div className="studio-glass inline-flex items-center gap-gutter-sm rounded-full border border-white/15 px-gutter-md py-gutter-xs backdrop-blur-md">
            <span className="studio-accent-soft font-mono text-mono-sm uppercase tracking-wider">
              SKU: TNG-24-{variant.id.toUpperCase()}
            </span>
            <span aria-hidden="true" className="text-white/30">
              •
            </span>
            <span className="font-label text-label-sm text-white">
              {variant.name} ({displayCapacity})
            </span>
          </div>
        </div>

        {/* 12-Column Detail & Ukuran Layout */}
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left: Interactive Multi-Photo Gallery & Quick Purchase */}
          <aside className="studio-glass flex flex-col items-center gap-gutter-md rounded-lg border border-white/15 p-gutter-lg shadow-2xl backdrop-blur-md lg:col-span-5">
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md border border-white/10 bg-black/25">
              <SafeImage
                src={currentGalleryItem.src}
                alt={currentGalleryItem.alt}
                className={`h-full w-full transition-opacity duration-150 ${
                  galleryIndex === 0 ? 'object-contain p-gutter-sm' : 'object-cover'
                }`}
              />
              <span className="studio-glass-strong absolute bottom-gutter-sm left-gutter-sm rounded-full border border-white/15 px-gutter-sm py-gutter-xs font-label text-label-sm text-white backdrop-blur-md">
                {currentGalleryItem.caption}
              </span>
            </div>

            {/* 6-Photo Gallery Thumbnails */}
            <div className="grid w-full grid-cols-6 gap-gutter-xs" role="group" aria-label="Galeri foto detail tas">
              {galleryItems.map((item, idx) => {
                const isSelected = idx === galleryIndex;
                return (
                  <button
                    key={`${activeKey}-thumb-${idx}`}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    aria-label={item.caption}
                    aria-pressed={isSelected}
                    className={`aspect-square overflow-hidden rounded-sm bg-black/30 transition-all duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                      isSelected
                        ? 'border-2 border-white opacity-100'
                        : 'border border-white/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.caption}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Variant & Price Row */}
            <div className="flex w-full items-center justify-between gap-gutter-sm pt-gutter-xs">
              <div className="flex flex-col">
                <h2 className="font-display text-title-md text-white">{displayTitle}</h2>
                <p className="font-label text-label-sm text-white/80">
                  Varian {variant.name} · {displayCapacity}
                </p>
              </div>
              <div className="flex flex-col items-end tabular-nums">
                <span className="font-display text-title-lg text-white">
                  {formatRupiah(displayPrice)}
                </span>
                <span className="font-display text-label-sm text-white/55 line-through">
                  {formatRupiah(displayOriginalPrice)}
                </span>
              </div>
            </div>

            {/* Inline Quick Swatch + Size Switcher inside Detail */}
            <div className="flex w-full flex-wrap items-center justify-between gap-gutter-sm border-t border-white/15 pt-gutter-sm">
              <ColorwaySwatches
                activeIndex={activeColorIndex}
                onSelect={(idx) => onSelectColorway(idx, idx < activeColorIndex ? 'prev' : 'next')}
                size="sm"
              />
              {isTote ? (
                <div className="flex items-center gap-gutter-xs" role="group" aria-label="Pilih kapasitas tas">
                  {(['8L', '12L', '18L'] as BagSize[]).map((sz) => {
                    const active = sz === selectedSize;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onSelectSize(sz)}
                        aria-pressed={active}
                        className={`h-8 rounded-full px-gutter-sm font-label text-label-sm transition-all duration-150 ${
                          active
                            ? 'studio-accent-text bg-white shadow-md'
                            : 'border border-white/20 text-white hover:bg-white/10'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span className="font-label text-label-sm text-white/85">
                  Kapasitas {displayCapacity}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleBuy}
              className="studio-accent-text inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-white px-gutter-lg py-gutter-sm font-label text-label-lg shadow-xl transition-transform duration-150 hover:scale-[1.02] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Dapatkan Sekarang</span>
            </button>
          </aside>

          {/* Right: Light-Surface Visual Interior, Dimensions & Specs */}
          <div className="flex flex-col gap-gutter-lg rounded-lg border border-light-outline-variant/60 bg-light-surface p-gutter-lg text-light-on-surface shadow-2xl sm:p-gutter-xl lg:col-span-7">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="studio-accent-text font-label text-label-sm uppercase tracking-wider">
                  Galeri &amp; Spesifikasi
                </span>
                <h1
                  id="detail-produk-heading"
                  className="text-balance font-headline text-headline-md text-light-on-surface"
                >
                  Detail, Isi Tas &amp; Ukuran
                </h1>
              </div>

              <div
                role="tablist"
                aria-label="Informasi Detail Tas"
                className="inline-flex flex-wrap items-center gap-gutter-xs rounded-full bg-light-surface-container p-gutter-xs"
              >
                {[
                  { id: 'visual' as DetailTabId, label: 'Isi & Visual Tas', Icon: Images },
                  { id: 'ukuran' as DetailTabId, label: 'Dimensi & Kapasitas', Icon: Ruler },
                  { id: 'bahan' as DetailTabId, label: 'Material & Jahitan', Icon: Backpack },
                  { id: 'perawatan' as DetailTabId, label: 'Perawatan', Icon: Sparkles },
                ].map(({ id, label, Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center gap-gutter-xs whitespace-nowrap rounded-full px-gutter-md py-gutter-xs font-label text-label-sm transition-colors duration-150 ${
                        active
                          ? 'studio-accent-text bg-white shadow-sm'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel 0: Isi & Visual Tas */}
            {activeTab === 'visual' && (
              <div role="tabpanel" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                {[
                  {
                    idx: 1,
                    title: 'Isi & Kompartemen Luas',
                    desc: 'Saku ritsleting dalam, slot botol minum, dan sekat rapi untuk buku catatan.',
                  },
                  {
                    idx: 2,
                    title: 'Slot Laptop 14" Berbantalan',
                    desc: 'Pelindung busa tebal menjaga laptop tetap stabil dan aman dari benturan.',
                  },
                  {
                    idx: 3,
                    title: 'Jahitan Bartack & YKK',
                    desc: 'Jahitan ganda pada tali webbing dan kepala ritsleting metal tahan lama.',
                  },
                  {
                    idx: 4,
                    title: 'Kanvas Anti-Air 600D',
                    desc: 'Lapisan PU menahan percikan hujan agar dokumen tetap kering.',
                  },
                ].map((card) => {
                  const item = galleryItems[card.idx];
                  const isActive = galleryIndex === card.idx;
                  return (
                    <button
                      key={card.idx}
                      type="button"
                      onClick={() => setGalleryIndex(card.idx)}
                      className={`group overflow-hidden rounded-md border bg-white text-left transition-all duration-150 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                        isActive ? 'border-light-primary ring-1 ring-light-primary/30' : 'border-light-outline-variant/60'
                      }`}
                    >
                      <div className="h-36 w-full overflow-hidden bg-light-surface-container-low">
                        <SafeImage
                          src={item.src}
                          alt={item.alt}
                          className="h-full w-full object-cover transition-transform duration-150 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs p-gutter-md">
                        <h3 className="font-title text-title-md text-light-on-surface">{card.title}</h3>
                        <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                          {card.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Panel 1: Dimensi & Kapasitas */}
            {activeTab === 'ukuran' && (
              <div role="tabpanel" className="flex flex-col gap-gutter-md">
                <div className="overflow-x-auto rounded-md border border-light-outline-variant/60 bg-white">
                  <table className="w-full border-collapse text-left tabular-nums">
                    <thead>
                      <tr className="border-b border-light-outline-variant/60 bg-light-surface-container-low">
                        <th className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                          Kapasitas
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                          Lebar (cm)
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                          Tinggi (cm)
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                          Tebal (cm)
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                          Muatan Laptop
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant/40">
                      {(['8L', '12L', '18L'] as BagSize[]).map((sz) => {
                        const row = SIZE_SPECS[sz];
                        const isMatch = sz === selectedSize;
                        return (
                          <tr
                            key={sz}
                            onClick={() => onSelectSize(sz)}
                            className={`cursor-pointer transition-colors duration-150 ${
                              isMatch ? 'bg-light-surface-container-low/90' : 'hover:bg-light-surface-container-low/40'
                            }`}
                          >
                            <td className="studio-accent-text px-gutter-md py-gutter-sm font-label text-label-lg">
                              {row.label}
                            </td>
                            <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                              {row.width}
                            </td>
                            <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                              {row.height}
                            </td>
                            <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                              {row.depth}
                            </td>
                            <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">
                              {row.laptop}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <dl className="grid grid-cols-1 gap-gutter-md sm:grid-cols-3">
                  <div className="rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-md">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Material Utama
                    </dt>
                    <dd className="mt-gutter-xs font-title text-title-md text-light-on-surface">
                      Cordura 600D Anti-Air
                    </dd>
                  </div>
                  <div className="rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-md">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Beban Maksimal
                    </dt>
                    <dd className="mt-gutter-xs font-title text-title-md text-light-on-surface">
                      12 kg (Jahitan Bartack)
                    </dd>
                  </div>
                  <div className="rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-md">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Ritsleting &amp; Garansi
                    </dt>
                    <dd className="mt-gutter-xs font-title text-title-md text-light-on-surface">
                      YKK &amp; Garansi 2 Thn
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Panel 2: Material & Jahitan */}
            {activeTab === 'bahan' && (
              <div role="tabpanel" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                {[
                  {
                    Icon: Droplets,
                    title: 'Lapisan Anti-Air',
                    desc: 'Kanvas berlapis PU menahan percikan hujan ringan agar perangkat dan dokumen di dalam tetap kering.',
                  },
                  {
                    Icon: Verified,
                    title: 'Jahitan Bartack Kuat',
                    desc: 'Penguatan jahitan ganda pada pangkal tali bahu mampu menopang beban harian hingga 12 kg dengan stabil.',
                  },
                  {
                    Icon: Palette,
                    title: 'Kontras Warna Bersih',
                    desc: 'Kombinasi bodi kanvas putih bersih dengan tali webbing pilihan yang tahan gesekan dan tidak mudah pudar.',
                  },
                  {
                    Icon: Laptop,
                    title: 'Sekat Terorganisir',
                    desc: 'Dilengkapi saku depan cepat akses, slot botol minum samping, dan bantalan busa tebal untuk laptop.',
                  },
                ].map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex flex-col gap-gutter-xs rounded-md border border-light-outline-variant/60 bg-white p-gutter-md"
                  >
                    <Icon className="studio-accent-text h-5 w-5" aria-hidden="true" />
                    <h3 className="font-title text-title-md text-light-on-surface">{title}</h3>
                    <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Panel 3: Perawatan */}
            {activeTab === 'perawatan' && (
              <div role="tabpanel" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-3">
                {[
                  {
                    Icon: Sparkles,
                    title: 'Bersihkan Noda Lokal',
                    desc: 'Seka bagian kanvas putih dengan kain lembap dan sabun lembut.',
                  },
                  {
                    Icon: Ban,
                    title: 'Jangan Mesin Cuci',
                    desc: 'Hindari mesin cuci dan pemutih agar lapisan anti-air tetap awet.',
                  },
                  {
                    Icon: Wind,
                    title: 'Keringkan di Tempat Teduh',
                    desc: 'Angin-anginkan dengan ritsleting terbuka dan hindari terik langsung.',
                  },
                ].map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex flex-col gap-gutter-xs rounded-md border border-light-outline-variant/60 bg-white p-gutter-md"
                  >
                    <Icon className="studio-accent-text h-5 w-5" aria-hidden="true" />
                    <h3 className="font-title text-title-md text-light-on-surface">{title}</h3>
                    <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <main className="page-anim-in-left relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-gutter-xl py-gutter-xl lg:grid-cols-12">
      {/* Left Column: Editorial Headline, Copy, CTA */}
      <section className="order-2 flex flex-col items-start gap-gutter-lg lg:order-1 lg:col-span-4">
        <div className="flex flex-col gap-gutter-md">
          <h1 className="text-balance font-display text-display-lg-mobile text-white lg:text-display-lg">
            {displayHeadline}
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-md text-white/90">
            {displayDescription}
          </p>
        </div>

        {/* Inline Feature Highlights */}
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="studio-glass inline-flex items-center gap-gutter-xs rounded-full border border-white/15 px-gutter-md py-gutter-xs font-label text-label-sm text-white shadow-md backdrop-blur-sm">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kanvas Anti-Air</span>
          </span>
          <span className="studio-glass inline-flex items-center gap-gutter-xs rounded-full border border-white/15 px-gutter-md py-gutter-xs font-label text-label-sm text-white shadow-md backdrop-blur-sm">
            <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{displayLaptop}</span>
          </span>
          <span className="studio-glass inline-flex items-center gap-gutter-xs rounded-full border border-white/15 px-gutter-md py-gutter-xs font-label text-label-sm text-white shadow-md backdrop-blur-sm">
            <Verified className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tali Webbing Kuat</span>
          </span>
        </div>

        {/* Primary & Detail Actions */}
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleBuy}
            className="studio-accent-text inline-flex items-center justify-center gap-gutter-sm rounded-full bg-white px-gutter-lg py-gutter-sm font-label text-label-lg shadow-xl transition-transform duration-150 ease-out hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Dapatkan Sekarang</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleDetail(true)}
            className="studio-glass inline-flex items-center justify-center gap-gutter-xs rounded-full border border-white/15 px-gutter-lg py-gutter-sm font-label text-label-lg text-white shadow-lg backdrop-blur-md transition-all duration-150 ease-out hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span>Detail &amp; Ukuran</span>
          </button>
        </div>
      </section>

      {/* Center Column: Floating Bag with Side Arrows & Spec Strip */}
      <section className="order-1 flex flex-col items-center justify-center gap-gutter-md lg:order-2 lg:col-span-5">
        <div className="relative flex w-full max-w-[520px] items-center justify-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => onSelectColorway(activeColorIndex - 1, 'prev')}
            aria-label="Warna sebelumnya"
            className="studio-glass relative z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white shadow-lg backdrop-blur-md transition-all duration-150 hover:scale-105 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="relative flex aspect-square w-full max-w-[400px] items-center justify-center overflow-visible">
            {/* 3D Studio Pedestal Floor Shadow & Rim Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-1/2 h-8 w-60 -translate-x-1/2 rounded-full bg-black/55 blur-lg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-1/2 h-12 w-80 -translate-x-1/2 rounded-full blur-2xl"
              style={{ backgroundColor: variant.theme.glowOuter }}
            />

            {ghostSrc && animClass && (
              <SafeImage
                key={`ghost-${ghostSrc}`}
                src={ghostSrc}
                alt=""
                ariaHidden
                className={`pointer-events-none absolute inset-0 h-full w-full object-contain garment-mask bag-3d-depth ${animClass.ghost}`}
              />
            )}

            <SafeImage
              key={`hero-${activeKey}`}
              src={productImage.src}
              alt={productImage.alt}
              className={`relative h-full w-full object-contain garment-mask bag-3d-depth ${
                animClass ? animClass.hero : ''
              }`}
            />
          </div>

          <button
            type="button"
            onClick={() => onSelectColorway(activeColorIndex + 1, 'next')}
            aria-label="Warna berikutnya"
            className="studio-glass relative z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white shadow-lg backdrop-blur-md transition-all duration-150 hover:scale-105 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-balance text-center font-display text-title-lg tracking-wide text-white">
          {displayTagline}
        </p>

        {/* Compact Glassmorphic Spec Strip */}
        <div
          aria-label="Ringkasan spesifikasi tas"
          className="studio-glass flex max-w-full flex-wrap items-center justify-center gap-x-gutter-sm gap-y-gutter-xs whitespace-nowrap rounded-full border border-white/15 px-gutter-md py-gutter-sm shadow-lg backdrop-blur-md lg:flex-nowrap"
        >
          <div className="inline-flex items-center gap-gutter-xs">
            <Shield className="studio-accent-soft h-4 w-4" aria-hidden="true" />
            <span className="font-label text-label-sm text-white/90">Cordura 600D</span>
          </div>
          <span aria-hidden="true" className="text-white/30">
            •
          </span>
          <div className="inline-flex items-center gap-gutter-xs">
            <Laptop className="studio-accent-soft h-4 w-4" aria-hidden="true" />
            <span className="font-label text-label-sm text-white/90">{displayLaptop}</span>
          </div>
          <span aria-hidden="true" className="text-white/30">
            •
          </span>
          <div className="inline-flex items-center gap-gutter-xs">
            <Verified className="studio-accent-soft h-4 w-4" aria-hidden="true" />
            <span className="font-label text-label-sm text-white/90">Garansi 2 Thn</span>
          </div>
          <button
            type="button"
            onClick={() => onToggleDetail(true)}
            className="studio-accent-soft inline-flex items-center gap-gutter-xs rounded-full border-l border-white/20 pl-gutter-sm font-label text-label-sm transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>Detail</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Right Column: Pricing, Capacity Selector, Colorway Selector */}
      <aside className="order-3 flex flex-col items-start gap-gutter-xl lg:col-span-3 lg:items-end">
        <div className="flex flex-col items-start gap-gutter-xs tabular-nums lg:items-end">
          <span className="font-display text-headline-lg text-white">
            {formatRupiah(displayPrice)}
          </span>
          <span className="font-display text-title-lg text-white/60 line-through">
            {formatRupiah(displayOriginalPrice)}
          </span>
        </div>

        {/* Capacity / Size Selector */}
        <div className="flex flex-col items-start gap-gutter-sm lg:items-end">
          <span className="font-body text-body-md text-white/90">
            {isTote ? 'Pilih kapasitas:' : 'Kapasitas model:'}
          </span>
          {isTote ? (
            <div className="flex items-center gap-gutter-sm" role="group" aria-label="Pilih kapasitas tas">
              {(['8L', '12L', '18L'] as BagSize[]).map((sz) => {
                const isSelected = sz === selectedSize;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => onSelectSize(sz)}
                    aria-pressed={isSelected}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full font-label text-label-lg transition-all duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                      isSelected
                        ? 'studio-accent-text bg-white shadow-xl hover:scale-105'
                        : 'studio-glass border border-white/15 text-white shadow-md backdrop-blur-sm hover:brightness-110'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="studio-accent-text inline-flex h-11 items-center justify-center rounded-full bg-white px-gutter-lg font-label text-label-lg shadow-xl">
              {displayCapacity}
            </span>
          )}
        </div>

        {/* Colorway Selector */}
        <div className="flex flex-col items-start gap-gutter-sm lg:items-end">
          <div className="flex items-center gap-gutter-xs">
            <span className="font-body text-body-md text-white/90">Warna:</span>
            <span className="font-label text-label-lg text-white">{variant.name}</span>
          </div>
          <ColorwaySwatches
            activeIndex={activeColorIndex}
            onSelect={(idx) => onSelectColorway(idx, idx < activeColorIndex ? 'prev' : 'next')}
            size="lg"
          />
        </div>
      </aside>
    </main>
  );
}
