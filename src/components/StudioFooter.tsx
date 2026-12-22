import { Camera, Share2, Store } from 'lucide-react';
import type { AppRoute } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface NextBagPreview {
  title: string;
  imageSrc: string;
  imageAlt: string;
}

interface StudioFooterProps {
  onNavigate: (route: AppRoute) => void;
  onShare: () => void;
  onInstagram: () => void;
  nextBagPreview?: NextBagPreview;
  onCycleNextBag?: () => void;
}

export function StudioFooter({
  onNavigate,
  onShare,
  onInstagram,
  nextBagPreview,
  onCycleNextBag,
}: StudioFooterProps) {
  return (
    <footer className="relative z-10 mx-auto flex w-full max-w-[1360px] items-end justify-between gap-gutter-md pt-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={onInstagram}
          aria-label="Instagram TAS TNG"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          aria-label="Katalog Lengkap"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Store className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onShare}
          aria-label="Bagikan Halaman"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {nextBagPreview && onCycleNextBag ? (
        <button
          type="button"
          onClick={onCycleNextBag}
          aria-label={`Lihat varian tas ${nextBagPreview.title}`}
          className="studio-glass group flex items-center gap-gutter-sm rounded-md border border-white/15 p-gutter-xs pr-gutter-md shadow-xl backdrop-blur-md transition-all duration-150 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-sm bg-white/10 p-1">
            <SafeImage
              src={nextBagPreview.imageSrc}
              alt={nextBagPreview.imageAlt}
              className="h-full w-full object-contain garment-mask transition-transform duration-150 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col items-start text-left">
            <span className="font-label text-label-sm text-white/70">Varian Berikutnya</span>
            <span className="whitespace-nowrap font-label text-label-sm text-white">
              {nextBagPreview.title}
            </span>
          </div>
        </button>
      ) : (
        <span className="font-mono text-mono-sm text-white/70">© 2026 TAS TNG JAKARTA</span>
      )}
    </footer>
  );
}
