import { ChevronRight, Verified } from 'lucide-react';
import { COLORWAY_VARIANTS, type AppRoute } from '../data/catalog';
import { ColorwaySwatches } from '../components/ColorwaySwatches';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  activeColorIndex: number;
  onSelectColorway: (index: number) => void;
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ activeColorIndex, onSelectColorway, onNavigate }: AboutPageProps) {
  const variant = COLORWAY_VARIANTS[activeColorIndex];

  return (
    <main className="animate-fade-up relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-gutter-xl py-gutter-xl lg:grid-cols-12">
      {/* Left Column: Editorial Story & Pillars */}
      <section className="flex flex-col items-start gap-gutter-lg lg:col-span-6">
        <div className="flex w-full flex-wrap items-center justify-between gap-gutter-md">
          <span className="studio-accent-soft font-mono text-mono-sm uppercase tracking-widest">
            ATELIER &amp; FILOSOFI
          </span>
          <div className="flex items-center gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-label text-label-sm text-white/80">Warna:</span>
              <span className="font-label text-label-sm text-white">{variant.name}</span>
            </div>
            <ColorwaySwatches
              activeIndex={activeColorIndex}
              onSelect={onSelectColorway}
              size="sm"
              ariaLabel="Pilih warna tema studio"
            />
          </div>
        </div>

        <h1 className="text-balance font-display text-display-lg-mobile text-white lg:text-display-lg">
          {variant.storyHeadline}
        </h1>
        <p className="max-w-prose text-pretty font-body text-body-md text-white/90">
          {variant.storyDesc}
        </p>

        {/* 3 Craftsmanship Metrics */}
        <div className="grid w-full grid-cols-1 gap-gutter-md sm:grid-cols-3">
          <div className="studio-glass flex flex-col gap-gutter-xs rounded-md border border-white/15 p-gutter-md shadow-lg backdrop-blur-md">
            <span className="font-display text-headline-md tabular-nums text-white">100%</span>
            <span className="font-label text-label-sm text-white/80">Kanvas Water-Repellent</span>
          </div>
          <div className="studio-glass flex flex-col gap-gutter-xs rounded-md border border-white/15 p-gutter-md shadow-lg backdrop-blur-md">
            <span className="font-display text-headline-md tabular-nums text-white">12 kg</span>
            <span className="font-label text-label-sm text-white/80">Uji Beban Bartack</span>
          </div>
          <div className="studio-glass flex flex-col gap-gutter-xs rounded-md border border-white/15 p-gutter-md shadow-lg backdrop-blur-md">
            <span className="font-display text-headline-md tabular-nums text-white">2 Thn</span>
            <span className="font-label text-label-sm text-white/80">Garansi Jahitan Resmi</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="studio-accent-text inline-flex items-center gap-gutter-sm rounded-full bg-white px-gutter-lg py-gutter-sm font-label text-label-lg shadow-xl transition-transform duration-150 hover:scale-105 active:scale-95"
          >
            <span>Jelajahi Koleksi</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="studio-glass inline-flex items-center gap-gutter-xs rounded-full border border-white/15 px-gutter-lg py-gutter-sm font-label text-label-lg text-white shadow-lg backdrop-blur-md transition-all duration-150 hover:brightness-110"
          >
            <span>Hubungi Atelier</span>
          </button>
        </div>
      </section>

      {/* Right Column: Atelier Craftsmanship Visual */}
      <section className="flex flex-col gap-gutter-md lg:col-span-6">
        <div className="studio-glass relative overflow-hidden rounded-lg border border-white/20 shadow-2xl">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <SafeImage
              key={`atelier-${variant.id}`}
              src={variant.atelierImgSrc}
              alt={variant.atelierImgAlt}
              className="animate-fade-up relative h-full w-full object-cover"
            />
          </div>
          <div className="studio-glass-strong flex items-center justify-between gap-gutter-md border-t border-white/15 p-gutter-lg backdrop-blur-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-title-md text-white">
                Kualitas Jahitan Tangan &amp; Ritsleting YKK
              </span>
              <span className="font-body text-body-md text-white/80">
                Diproduksi dalam jumlah terbatas untuk menjaga standar eksekutif.
              </span>
            </div>
            <Verified className="studio-accent-soft h-7 w-7 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </section>
    </main>
  );
}
