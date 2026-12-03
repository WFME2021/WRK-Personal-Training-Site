import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { AppScreenItem } from '../src/data/appScreens';

interface AppPreviewStripProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: AppScreenItem[];
  columns?: 2 | 3;
  variant?: 'corporate' | 'site';
  className?: string;
}

const ScreenCardImage: React.FC<{
  item: AppScreenItem;
  variant: 'corporate' | 'site';
}> = ({ item, variant }) => {
  const [hasError, setHasError] = useState(false);

  const surfaceClass =
    item.surface === 'white'
      ? 'bg-[#FFFFFF]'
      : item.surface === 'photo'
      ? variant === 'corporate'
        ? 'bg-[#FAF8F5]'
        : 'bg-cream'
      : variant === 'corporate'
      ? 'bg-[#FAF8F5]'
      : 'bg-cream';

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${surfaceClass}`}
      >
        <Smartphone
          className={`w-7 h-7 mb-2 ${
            variant === 'corporate' ? 'text-[#1E3B2F]/60' : 'text-forest/60'
          }`}
        />
        <span
          className={`font-serif text-base font-semibold ${
            variant === 'corporate' ? 'text-[#18181B]' : 'text-forest'
          }`}
        >
          {item.title}
        </span>
      </div>
    );
  }

  return (
    <div className={`w-full h-full ${surfaceClass}`}>
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full block ${
          item.surface === 'photo' ? 'object-cover' : 'object-contain p-2 sm:p-3'
        }`}
      />
    </div>
  );
};

export const AppPreviewStrip: React.FC<AppPreviewStripProps> = ({
  eyebrow,
  title,
  subtitle,
  items,
  columns = 3,
  variant = 'site',
  className = '',
}) => {
  const isCorp = variant === 'corporate';
  const gridClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-3';

  return (
    <div className={className}>
      {(eyebrow || title || subtitle) && (
        <div className="max-w-2xl mb-6 md:mb-8">
          {eyebrow && (
            <p
              className={`text-xs uppercase tracking-[0.18em] font-semibold mb-2 ${
                isCorp ? 'text-[#1E3B2F]' : 'text-forest/75'
              }`}
            >
              {eyebrow}
            </p>
          )}
          {title && (
            <h3
              className={`font-serif font-bold tracking-tight text-balance ${
                isCorp
                  ? 'text-2xl sm:text-3xl text-[#18181B]'
                  : 'text-2xl sm:text-3xl text-forest'
              }`}
            >
              {title}
            </h3>
          )}
          {subtitle && (
            <p
              className={`mt-2 leading-relaxed ${
                isCorp
                  ? 'text-[16px] text-[#52525B]'
                  : 'text-sm sm:text-base text-forest/80'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className={`grid ${gridClass} gap-5 sm:gap-6 items-stretch`}>
        {items.map((item) => (
          <figure
            key={item.id}
            className={`rounded-2xl overflow-hidden flex flex-col ${
              isCorp
                ? 'bg-[#FFFFFF] border border-[#E4E4E7] shadow-xs'
                : 'bg-quiet border border-forest/15 shadow-sm'
            }`}
          >
            <div
              className={`aspect-[4/3] w-full overflow-hidden border-b ${
                isCorp ? 'border-[#E4E4E7]' : 'border-forest/10'
              }`}
            >
              <ScreenCardImage item={item} variant={variant} />
            </div>

            <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-start">
              <p
                className={`font-sans font-bold text-base leading-snug ${
                  isCorp ? 'text-[#18181B]' : 'text-forest'
                }`}
              >
                {item.title}
              </p>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isCorp ? 'text-[#52525B]' : 'text-forest/80'
                }`}
              >
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};
