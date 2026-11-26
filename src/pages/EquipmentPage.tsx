import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { EquipmentCard } from '../components/EquipmentCard';
import { EQUIPMENT_CATEGORIES, EQUIPMENT_INVENTORY } from '../data/equipment';
import { CategoryId } from '../types/rental';
import { formatNaira } from '../utils/rentalMath';

interface EquipmentPageProps {
  initialCategory?: string | null;
  onNavigate: (path: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'alpha-asc';

const MAX_CATALOGUE_PRICE = Math.max(...EQUIPMENT_INVENTORY.map((item) => item.dailyPrice));

export const EquipmentPage: React.FC<EquipmentPageProps> = ({
  initialCategory,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [maxDailyPrice, setMaxDailyPrice] = useState<number>(MAX_CATALOGUE_PRICE);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    if (
      initialCategory &&
      EQUIPMENT_CATEGORIES.some((cat) => cat.id === initialCategory)
    ) {
      setSelectedCategory(initialCategory as CategoryId);
    } else if (!initialCategory) {
      setSelectedCategory('all');
    }
  }, [initialCategory]);

  const filteredEquipment = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = EQUIPMENT_INVENTORY.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'all' || item.categoryId === selectedCategory;

      const matchesPrice = item.dailyPrice <= maxDailyPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.dailyPrice - b.dailyPrice);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.dailyPrice - a.dailyPrice);
    } else if (sortBy === 'alpha-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [searchQuery, selectedCategory, maxDailyPrice, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    maxDailyPrice < MAX_CATALOGUE_PRICE ||
    sortBy !== 'featured';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMaxDailyPrice(MAX_CATALOGUE_PRICE);
    setSortBy('featured');
    onNavigate('/equipment');
  };

  return (
    <div className="bg-[#F4F5F7] min-h-screen py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight">
            Equipment Catalogue
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] mt-2 max-w-2xl">
            Search, filter by category or daily rate, and add the equipment you need to your rental basket.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#222222] text-white'
                : 'bg-white text-[#222222] border border-[#E5E7EB] hover:border-[#F97316]'
            }`}
          >
            All Categories ({EQUIPMENT_INVENTORY.length})
          </button>
          {EQUIPMENT_CATEGORIES.map((cat) => {
            const count = EQUIPMENT_INVENTORY.filter((i) => i.categoryId === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F97316] text-white'
                    : 'bg-white text-[#222222] border border-[#E5E7EB] hover:border-[#F97316]'
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>

        {/* Search, Max Price, Sort & Clear Controls */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Search Input */}
            <div className="md:col-span-5">
              <label
                htmlFor="equipment-search"
                className="block text-xs font-semibold text-[#222222] mb-1.5"
              >
                Search Equipment
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="equipment-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search PA speaker, chairs, camera, generator..."
                  className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] focus:bg-white focus:border-[#F97316]"
                />
              </div>
            </div>

            {/* Max Daily Price Filter */}
            <div className="md:col-span-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#222222] mb-1.5">
                <label htmlFor="max-price-slider" className="inline-flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>Max Daily Rate</span>
                </label>
                <span className="tabular-nums text-[#F97316]">
                  {formatNaira(maxDailyPrice)}
                </span>
              </div>
              <input
                id="max-price-slider"
                type="range"
                min={500}
                max={MAX_CATALOGUE_PRICE}
                step={500}
                value={maxDailyPrice}
                onChange={(e) => setMaxDailyPrice(Number(e.target.value))}
                className="w-full h-11 accent-[#F97316] cursor-pointer"
              />
            </div>

            {/* Sort Selector */}
            <div className="md:col-span-2">
              <label
                htmlFor="equipment-sort"
                className="block text-xs font-semibold text-[#222222] mb-1.5"
              >
                Sort By
              </label>
              <select
                id="equipment-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full h-11 px-3 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222]"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="alpha-asc">Alphabetical (A–Z)</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleClearFilters}
                disabled={!hasActiveFilters}
                className="w-full h-11 px-3 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F4F5F7] disabled:opacity-50 text-sm font-medium text-[#222222] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Matching Count */}
        <div className="flex items-center justify-between mb-6 text-sm text-[#6B7280]">
          <p className="tabular-nums">
            Showing <strong className="text-[#222222]">{filteredEquipment.length}</strong> of{' '}
            <strong className="text-[#222222]">{EQUIPMENT_INVENTORY.length}</strong> equipment items
          </p>
        </div>

        {/* Results Grid or Empty State */}
        {filteredEquipment.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center max-w-xl mx-auto">
            <p className="font-display text-lg font-bold text-[#222222] mb-2">
              No equipment matches your search. Try another keyword or adjust your filters.
            </p>
            <p className="text-sm text-[#6B7280] mb-6">
              Reset your search and filter settings to view our complete rental inventory.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="px-5 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((item) => (
              <EquipmentCard key={item.id} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
