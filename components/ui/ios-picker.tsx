'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';

interface PickerItem {
  label: string;
  value: string;
  sublabel?: string;
}

interface IosPickerProps {
  items:    PickerItem[];
  onChange?: (item: PickerItem) => void;
  title?:   string;
}

export function IosPicker({ items, onChange, title }: IosPickerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    axis:        'y',
    loop:        true,
    dragFree:    false,
    align:       'center',
    containScroll: false,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    onChange?.(items[index % items.length]);
  }, [emblaApi, items, onChange]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  return (
    <div className="flex flex-col items-center gap-2">
      {title && (
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
          {title}
        </p>
      )}

      {/* Picker Container */}
      <div className="relative w-48 h-[200px] overflow-hidden">

        {/* Selection Indicator */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10
                        border-t border-b border-gray-200 z-10
                        pointer-events-none" />

        {/* Top fade */}
        <div className="absolute inset-x-0 top-0 h-16 z-10
                        bg-gradient-to-b from-white to-transparent
                        pointer-events-none" />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-16 z-10
                        bg-gradient-to-t from-white to-transparent
                        pointer-events-none" />

        {/* Embla viewport */}
        <div ref={emblaRef} className="h-full overflow-hidden">
          <div className="flex flex-col h-full">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex-none h-10 flex flex-col
                           items-center justify-center cursor-pointer
                           transition-all duration-200"
                style={{
                  opacity:    i === selectedIndex ? 1 : 0.35,
                  transform:  i === selectedIndex
                    ? 'scale(1.05)' : 'scale(0.95)',
                }}
              >
                <span className={`text-sm font-semibold tracking-tight
                  ${i === selectedIndex ? 'text-black' : 'text-gray-400'}`}>
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="text-xs text-gray-400">
                    {item.sublabel}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected value display */}
      <p className="text-xs text-gray-500">
        เลือก: <span className="font-bold text-black">
          {items[selectedIndex]?.label}
        </span>
      </p>
    </div>
  );
}
