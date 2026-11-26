import React from 'react';

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill={inverted ? '#F97316' : '#222222'}
        />
        <path
          d="M18 8.5L20.1 10.6L22.9 9.9L23.6 12.7L26.4 13.4L25.7 16.2L27.8 18.3L25.7 20.4L26.4 23.2L23.6 23.9L22.9 26.7L20.1 26L18 28.1L15.9 26L13.1 26.7L12.4 23.9L9.6 23.2L10.3 20.4L8.2 18.3L10.3 16.2L9.6 13.4L12.4 12.7L13.1 9.9L15.9 10.6L18 8.5Z"
          stroke={inverted ? '#FFFFFF' : '#F97316'}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect
          x="14.2"
          y="14.5"
          width="7.6"
          height="7.6"
          rx="1.6"
          fill={inverted ? '#FFFFFF' : '#F97316'}
        />
      </svg>
      <span
        className={`font-display text-lg sm:text-xl font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#222222]'
        }`}
      >
        RockyRent <span className="text-[#F97316]">Gear</span>
      </span>
    </span>
  );
};
