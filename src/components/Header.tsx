import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useRental } from '../context/RentalContext';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const { totalUnitsCount } = useRental();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Equipment', path: '/equipment' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="shrink-0 focus-visible:rounded-md"
          aria-label="RockyRent Gear Home"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Concise single-line navigation links + Basket */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#222222]"
        >
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#F97316] text-[#F97316] font-semibold'
                    : 'border-transparent text-[#222222] hover:text-[#F97316] hover:border-[#E5E7EB]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="/basket"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/basket');
            }}
            className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentPath === '/basket'
                ? 'border-[#F97316] text-[#F97316] font-semibold'
                : 'border-transparent text-[#222222] hover:text-[#F97316]'
            }`}
            aria-label={`Rental Basket (${totalUnitsCount} items)`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Basket</span>
            <span
              className="tabular-nums inline-flex items-center justify-center min-w-[1.35rem] h-5 px-1.5 rounded-md text-xs font-semibold bg-[#F4F5F7] text-[#222222] border border-[#E5E7EB]"
              data-testid="header-basket-count"
            >
              {totalUnitsCount}
            </span>
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/basket"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/basket');
            }}
            className="md:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-[#222222] text-sm font-medium min-h-[40px]"
            aria-label={`Rental Basket (${totalUnitsCount} items)`}
          >
            <ShoppingBag className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
            <span className="tabular-nums font-semibold">{totalUnitsCount}</span>
          </a>

          <button
            type="button"
            onClick={() => handleLinkClick('/equipment')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse Equipment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] text-[#222222] hover:bg-[#F4F5F7] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F97316]/10 text-[#F97316] font-semibold'
                    : 'text-[#222222] hover:bg-[#F4F5F7]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/basket"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/basket');
            }}
            className={`flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium transition-colors ${
              currentPath === '/basket'
                ? 'bg-[#F97316]/10 text-[#F97316] font-semibold'
                : 'text-[#222222] hover:bg-[#F4F5F7]'
            }`}
          >
            <span>Rental Basket</span>
            <span className="tabular-nums font-semibold text-sm px-2 py-0.5 rounded bg-[#F4F5F7] border border-[#E5E7EB]">
              {totalUnitsCount}
            </span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick('/equipment')}
            className="w-full mt-2 px-4 py-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-base font-semibold transition-colors cursor-pointer"
          >
            Browse Equipment
          </button>
        </div>
      )}
    </header>
  );
};
