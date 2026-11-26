import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useRental } from '../context/RentalContext';
import { EquipmentItem } from '../types/rental';
import { formatNaira, validateQuantity } from '../utils/rentalMath';
import { EquipmentImage } from './EquipmentImage';

interface EquipmentCardProps {
  item: EquipmentItem;
  onNavigate: (path: string) => void;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ item, onNavigate }) => {
  const { addToBasket, getItemQuantityInBasket } = useRental();
  const [quantity, setQuantity] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);
  const inBasketQty = getItemQuantityInBasket(item.id);

  const handleQtyChange = (nextVal: number) => {
    setError(null);
    if (Number.isNaN(nextVal)) {
      setQuantity(1);
      return;
    }
    if (nextVal < 1) {
      setQuantity(1);
      return;
    }
    if (nextVal > item.availableQuantity) {
      setQuantity(item.availableQuantity);
      setError(
        `Only ${item.availableQuantity} units are currently listed as available. Please reduce your quantity.`
      );
      return;
    }
    setQuantity(Math.floor(nextVal));
  };

  const handleAdd = () => {
    const check = validateQuantity(quantity, item.availableQuantity);
    if (!check.valid) {
      setError(check.error);
      return;
    }
    const result = addToBasket(item, quantity);
    if (!result.ok) {
      setError(result.error || 'Could not add item to basket.');
      return;
    }
    setError(null);
    setQuantity(1);
  };

  return (
    <article className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Equipment Photo */}
      <a
        href={`/equipment/${item.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(`/equipment/${item.slug}`);
        }}
        className="block relative aspect-[4/3] bg-[#F4F5F7] overflow-hidden"
      >
        <EquipmentImage
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />
      </a>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Clean unboxed metadata (Zero-pill discipline) */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] mb-1.5">
          <span className="font-medium text-[#222222]/75">{item.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{item.availableQuantity} listed available</span>
        </div>

        <h3 className="font-display text-lg font-bold text-[#222222] leading-snug mb-2">
          <a
            href={`/equipment/${item.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/equipment/${item.slug}`);
            }}
            className="hover:text-[#F97316] transition-colors"
          >
            {item.name}
          </a>
        </h3>

        <p className="text-sm text-[#6B7280] leading-relaxed mb-4 line-clamp-2">
          {item.shortDescription}
        </p>

        {/* Price Line */}
        <div className="mt-auto pt-3 border-t border-[#E5E7EB]">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div>
              <span className="font-display text-xl font-bold text-[#F97316] tabular-nums">
                {formatNaira(item.dailyPrice)}
              </span>
              <span className="text-xs text-[#6B7280] ml-1">
                / day {item.priceUnitLabel ? `(${item.priceUnitLabel})` : ''}
              </span>
            </div>
            {inBasketQty > 0 && (
              <span className="text-xs font-medium text-[#222222] tabular-nums">
                {inBasketQty} in basket
              </span>
            )}
          </div>

          {/* Quantity selector & Add to Basket */}
          <div className="flex items-center gap-2 mb-2.5">
            <div
              className="inline-flex items-center border border-[#E5E7EB] rounded-lg bg-[#F4F5F7] h-10 shrink-0"
              aria-label={`Quantity for ${item.name}`}
            >
              <button
                type="button"
                onClick={() => handleQtyChange(quantity - 1)}
                className="w-9 h-10 flex items-center justify-center text-[#222222] hover:text-[#F97316] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                min={1}
                max={item.availableQuantity}
                value={quantity}
                onChange={(e) => handleQtyChange(Number(e.target.value))}
                aria-label="Quantity"
                className="w-11 text-center text-sm font-semibold text-[#222222] bg-transparent tabular-nums focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleQtyChange(quantity + 1)}
                className="w-9 h-10 flex items-center justify-center text-[#222222] hover:text-[#F97316] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-10 px-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Add to Basket</span>
            </button>
          </div>

          {error && (
            <p className="text-xs text-red-600 font-medium mb-2" role="alert">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={() => onNavigate(`/equipment/${item.slug}`)}
            className="w-full h-9 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F4F5F7] text-[#222222] text-sm font-medium transition-colors cursor-pointer"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};
