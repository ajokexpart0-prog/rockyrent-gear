import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface EquipmentImageProps {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  fallbackLabel?: string;
}

export const EquipmentImage: React.FC<EquipmentImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  lazy = true,
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#F4F5F7] flex flex-col items-center justify-center p-4 text-center border border-[#E5E7EB]"
      >
        <Package className="w-9 h-9 text-[#F97316] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#6B7280] line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
