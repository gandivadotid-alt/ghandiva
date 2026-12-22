import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
  onAnimationEnd?: () => void;
}

export function SafeImage({ src, alt, className = '', ariaHidden, onAnimationEnd }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role={ariaHidden ? undefined : 'img'}
        aria-label={ariaHidden ? undefined : alt}
        aria-hidden={ariaHidden}
        className={`flex flex-col items-center justify-center gap-2 rounded-md bg-white/10 p-4 text-white/75 backdrop-blur-sm ${className}`}
      >
        <ShoppingBag className="h-8 w-8 opacity-70" />
        <span className="max-w-[160px] text-center font-label text-label-sm">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={ariaHidden ? '' : alt}
      aria-hidden={ariaHidden}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onAnimationEnd={onAnimationEnd}
      className={className}
    />
  );
}
