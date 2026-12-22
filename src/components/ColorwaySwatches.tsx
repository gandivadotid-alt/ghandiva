import { COLORWAY_VARIANTS } from '../data/catalog';

interface ColorwaySwatchesProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-7 h-7',
  md: 'w-8 h-8',
  lg: 'w-9 h-9',
};

export function ColorwaySwatches({
  activeIndex,
  onSelect,
  size = 'lg',
  ariaLabel = 'Pilih warna tas',
}: ColorwaySwatchesProps) {
  const dim = SIZE_CLASSES[size];

  return (
    <div className="flex items-center gap-gutter-sm" role="group" aria-label={ariaLabel}>
      {COLORWAY_VARIANTS.map((variant, idx) => {
        const isSelected = idx === activeIndex;
        return (
          <button
            key={variant.id}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={variant.name}
            aria-pressed={isSelected}
            title={variant.name}
            className={`${dim} rounded-full transition-all duration-150 ease-out hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
              isSelected
                ? 'ring-2 ring-white ring-offset-2 studio-ring-offset shadow-lg opacity-100'
                : 'border border-white/30 shadow-md opacity-80 hover:opacity-100'
            }`}
            style={{
              background: `linear-gradient(135deg, #FFFFFF 48%, ${variant.theme.swatchHex} 52%)`,
            }}
          />
        );
      })}
    </div>
  );
}
