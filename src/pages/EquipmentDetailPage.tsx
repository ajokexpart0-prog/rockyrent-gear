import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Box,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { EquipmentCard } from '../components/EquipmentCard';
import { EquipmentImage } from '../components/EquipmentImage';
import { ThreeGearInspector } from '../components/ThreeGearInspector';
import { useRental } from '../context/RentalContext';
import { BUSINESS_INFO, EQUIPMENT_INVENTORY } from '../data/equipment';
import {
  buildWhatsAppEnquiryUrl,
  buildWhatsAppMessage,
  formatNaira,
  getTodayDateString,
  validateQuantity,
} from '../utils/rentalMath';

interface EquipmentDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const EquipmentDetailPage: React.FC<EquipmentDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const item = useMemo(
    () => EQUIPMENT_INVENTORY.find((eq) => eq.slug === slug),
    [slug]
  );

  const {
    addToBasket,
    getItemQuantityInBasket,
    dates,
    setDates,
    dateValidation,
    rentalDays,
    enquiryDetails,
  } = useRental();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [qtyError, setQtyError] = useState<string | null>(null);
  const [show3D, setShow3D] = useState(false);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#222222] mb-3">
          Equipment Item Not Found
        </h1>
        <p className="text-sm text-[#6B7280] mb-6">
          The requested equipment item may have moved or is unavailable.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/equipment')}
          className="px-5 py-2.5 rounded-lg bg-[#F97316] text-white text-sm font-semibold cursor-pointer"
        >
          Back to Equipment Catalogue
        </button>
      </div>
    );
  }

  const gallery = item.galleryImages && item.galleryImages.length > 0 ? item.galleryImages : [item.image];
  const activeImage = gallery[selectedImageIdx] || item.image;
  const inBasketQty = getItemQuantityInBasket(item.id);
  const estimatedItemCost = dateValidation.isValid
    ? item.dailyPrice * quantity * rentalDays
    : 0;

  const relatedItems = EQUIPMENT_INVENTORY.filter(
    (other) => other.id !== item.id && other.categoryId === item.categoryId
  ).slice(0, 3);

  const handleQtyChange = (nextVal: number) => {
    setQtyError(null);
    if (Number.isNaN(nextVal) || nextVal < 1) {
      setQuantity(1);
      return;
    }
    if (nextVal > item.availableQuantity) {
      setQuantity(item.availableQuantity);
      setQtyError(
        `Only ${item.availableQuantity} units are currently listed as available. Please reduce your quantity.`
      );
      return;
    }
    setQuantity(Math.floor(nextVal));
  };

  const handleAdd = () => {
    const check = validateQuantity(quantity, item.availableQuantity);
    if (!check.valid) {
      setQtyError(check.error);
      return;
    }
    const result = addToBasket(item, quantity);
    if (!result.ok) {
      setQtyError(result.error || 'Could not add item.');
      return;
    }
    setQtyError(null);
  };

  const quickWhatsAppUrl = buildWhatsAppEnquiryUrl(
    buildWhatsAppMessage({
      details: {
        ...enquiryDetails,
        fullName: enquiryDetails.fullName || 'Prospective Customer',
        phoneNumber: enquiryDetails.phoneNumber || 'Provided on WhatsApp',
      },
      dates,
      rentalDays: dateValidation.isValid ? rentalDays : 1,
      lines: [
        {
          item,
          quantity,
          lineTotal: item.dailyPrice * quantity * (dateValidation.isValid ? rentalDays : 1),
        },
      ],
      grandTotal: item.dailyPrice * quantity * (dateValidation.isValid ? rentalDays : 1),
    })
  );

  return (
    <div className="bg-white py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#6B7280] mb-6">
          <button
            type="button"
            onClick={() => onNavigate('/equipment')}
            className="inline-flex items-center gap-1.5 text-[#222222] hover:text-[#F97316] font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Equipment</span>
          </button>
          <span aria-hidden="true">/</span>
          <a
            href={`/equipment?category=${item.categoryId}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/equipment?category=${item.categoryId}`);
            }}
            className="hover:text-[#F97316]"
          >
            {item.categoryLabel}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#222222] font-medium">{item.name}</span>
        </div>

        {/* Main 2-Column Product Detail Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F4F5F7]">
              <EquipmentImage
                src={activeImage}
                alt={item.name}
                lazy={false}
                className="w-full h-full object-cover"
              />
            </div>

            {item.isIllustrativePhoto && (
              <p className="text-xs text-[#6B7280]">
                Illustrative studio photograph showing equipment type. Specific unit finish may vary; physical condition and availability are confirmed prior to booking.
              </p>
            )}

            {gallery.length > 1 && (
              <div className="flex items-center gap-3">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      selectedImageIdx === idx
                        ? 'border-[#F97316]'
                        : 'border-[#E5E7EB] hover:border-[#222222]/40'
                    }`}
                  >
                    <EquipmentImage src={imgSrc} alt={`${item.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            {item.model3dKey && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShow3D((prev) => !prev)}
                  className="px-4 py-2.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] hover:bg-[#E5E7EB]/70 text-sm font-semibold text-[#222222] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Box className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                  <span>{show3D ? 'Hide 3D Equipment View' : 'Inspect 3D Setup Preview'}</span>
                </button>
                {show3D && (
                  <div className="mt-4">
                    <ThreeGearInspector initialModel={item.model3dKey} compact />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Contiguous Rental Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#F97316] uppercase tracking-wider mb-1.5">
                {item.categoryLabel}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-3">
                {item.name}
              </h1>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-[#F97316] tabular-nums">
                  {formatNaira(item.dailyPrice)}
                </span>
                <span className="text-sm text-[#6B7280]">
                  per day {item.priceUnitLabel ? `(${item.priceUnitLabel})` : ''}
                </span>
                <span aria-hidden="true" className="text-[#E5E7EB]">|</span>
                <span className="text-sm font-medium text-[#222222] tabular-nums">
                  {item.availableQuantity} units listed in stock
                </span>
              </div>
              <p className="text-xs text-[#6B7280] mt-1">
                Listed inventory count is for planning; exact date availability is confirmed after enquiry.
              </p>
            </div>

            <p className="text-base text-[#222222]/85 leading-relaxed">
              {item.fullDescription}
            </p>

            {/* Date & Cost Estimator Box */}
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="detail-col-date"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    Collection Date
                  </label>
                  <input
                    id="detail-col-date"
                    type="date"
                    min={getTodayDateString()}
                    value={dates.collectionDate}
                    onChange={(e) => setDates({ ...dates, collectionDate: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] tabular-nums"
                  />
                  {dateValidation.collectionError && (
                    <p className="mt-1 text-xs text-red-600">{dateValidation.collectionError}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="detail-ret-date"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    Return Date
                  </label>
                  <input
                    id="detail-ret-date"
                    type="date"
                    min={dates.collectionDate || getTodayDateString()}
                    value={dates.returnDate}
                    onChange={(e) => setDates({ ...dates, returnDate: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] tabular-nums"
                  />
                  {dateValidation.returnError && (
                    <p className="mt-1 text-xs text-red-600">{dateValidation.returnError}</p>
                  )}
                </div>
              </div>

              {/* Quantity + Add to Basket */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center border border-[#E5E7EB] rounded-lg bg-white h-11 self-start">
                  <button
                    type="button"
                    onClick={() => handleQtyChange(quantity - 1)}
                    className="w-11 h-11 flex items-center justify-center text-[#222222] hover:text-[#F97316] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={item.availableQuantity}
                    value={quantity}
                    onChange={(e) => handleQtyChange(Number(e.target.value))}
                    aria-label="Selected quantity"
                    className="w-14 text-center text-sm font-bold text-[#222222] tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleQtyChange(quantity + 1)}
                    className="w-11 h-11 flex items-center justify-center text-[#222222] hover:text-[#F97316] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-11 px-5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Basket</span>
                </button>
              </div>

              {qtyError && (
                <p className="text-xs text-red-600 font-medium" role="alert">
                  {qtyError}
                </p>
              )}

              {/* Live Estimated Cost */}
              <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">
                  {dateValidation.isValid
                    ? `Estimated cost (${quantity} × ${rentalDays} ${
                        rentalDays === 1 ? 'day' : 'days'
                      })`
                    : 'Select valid dates to estimate cost'}
                </span>
                <span className="font-display text-lg font-bold text-[#222222] tabular-nums">
                  {dateValidation.isValid ? formatNaira(estimatedItemCost) : '—'}
                </span>
              </div>

              {inBasketQty > 0 && (
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[#222222] font-medium">
                    Currently {inBasketQty} in your rental basket
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/basket')}
                    className="font-semibold text-[#F97316] hover:underline cursor-pointer"
                  >
                    Review Rental Basket →
                  </button>
                </div>
              )}
            </div>

            {/* Delivery & Direct WhatsApp Enquiry */}
            <div className="rounded-xl border border-[#E5E7EB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#222222]">
                    Delivery Available (Ilorin, Lagos, Osogbo &amp; Beyond)
                  </p>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Delivery fee to be confirmed based on location and distance.
                  </p>
                </div>
              </div>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-[#222222] hover:bg-black text-white text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                <span>WhatsApp Enquiry ({BUSINESS_INFO.whatsappLocal})</span>
              </a>
            </div>

            {/* Specifications & Included Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <h2 className="font-display text-base font-bold text-[#222222] mb-3">
                  Specifications
                </h2>
                <dl className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
                  {item.specifications.map((spec) => (
                    <div key={spec.label} className="py-2.5 text-sm">
                      <dt className="text-xs text-[#6B7280]">{spec.label}</dt>
                      <dd className="font-medium text-[#222222] mt-0.5">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="font-display text-base font-bold text-[#222222] mb-3">
                  What&apos;s Included
                </h2>
                <ul className="space-y-2.5 text-sm text-[#222222]">
                  {item.includedItems.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Equipment */}
        {relatedItems.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E5E7EB]">
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-6">
              Related Equipment
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedItems.map((rel) => (
                <EquipmentCard key={rel.id} item={rel} onNavigate={onNavigate} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
