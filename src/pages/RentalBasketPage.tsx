import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { EquipmentImage } from '../components/EquipmentImage';
import { NetlifyEnquiryForm } from '../components/NetlifyEnquiryForm';
import { useRental } from '../context/RentalContext';
import { BUSINESS_INFO } from '../data/equipment';
import { RentalMethod, ServiceLocation } from '../types/rental';
import {
  buildWhatsAppEnquiryUrl,
  buildWhatsAppMessage,
  formatNaira,
  formatReadableDate,
  getTodayDateString,
  validatePhoneNumber,
} from '../utils/rentalMath';

interface RentalBasketPageProps {
  onNavigate: (path: string) => void;
}

export const RentalBasketPage: React.FC<RentalBasketPageProps> = ({ onNavigate }) => {
  const {
    hydratedLines,
    dates,
    setDates,
    rentalDays,
    dateValidation,
    estimatedGrandTotal,
    enquiryDetails,
    setEnquiryDetails,
    updateQuantity,
    removeFromBasket,
    clearBasket,
  } = useRental();

  const [itemErrors, setItemErrors] = useState<Record<string, string>>({});
  const [whatsappErrors, setWhatsappErrors] = useState<Record<string, string>>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [showNetlifyForm, setShowNetlifyForm] = useState<boolean>(false);

  const handleStepQuantity = (equipmentId: string, nextQty: number) => {
    const res = updateQuantity(equipmentId, nextQty);
    if (!res.ok) {
      setItemErrors((prev) => ({
        ...prev,
        [equipmentId]: res.error || 'Invalid quantity.',
      }));
    } else {
      setItemErrors((prev) => {
        const copy = { ...prev };
        delete copy[equipmentId];
        return copy;
      });
    }
  };

  const whatsappPreviewMessage = useMemo(() => {
    if (hydratedLines.length === 0 || !dateValidation.isValid) return '';
    return buildWhatsAppMessage({
      details: enquiryDetails,
      dates,
      rentalDays,
      lines: hydratedLines,
      grandTotal: estimatedGrandTotal,
    });
  }, [enquiryDetails, dates, rentalDays, hydratedLines, estimatedGrandTotal, dateValidation.isValid]);

  const handleSendWhatsAppEnquiry = () => {
    const errors: Record<string, string> = {};

    if (hydratedLines.length === 0) {
      errors.basket = 'Please add at least one equipment item before sending an enquiry.';
    }
    if (dateValidation.collectionError) {
      errors.collectionDate = dateValidation.collectionError;
    }
    if (dateValidation.returnError) {
      errors.returnDate = dateValidation.returnError;
    }
    if (!enquiryDetails.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!enquiryDetails.phoneNumber.trim() || !validatePhoneNumber(enquiryDetails.phoneNumber)) {
      errors.phoneNumber = 'Please enter a valid phone number (e.g. 09079077610).';
    }
    if (
      enquiryDetails.preferredLocation === 'Other location' &&
      !enquiryDetails.otherLocationNote.trim()
    ) {
      errors.otherLocationNote = 'Please specify your town or city.';
    }
    if (
      enquiryDetails.rentalMethod === 'Request delivery' &&
      !enquiryDetails.deliveryAddress.trim()
    ) {
      errors.deliveryAddress = 'Please enter your delivery address or select customer collection.';
    }

    setWhatsappErrors(errors);
    if (Object.keys(errors).length > 0) {
      setPreparedWhatsAppUrl(null);
      return;
    }

    const url = buildWhatsAppEnquiryUrl(whatsappPreviewMessage);
    setPreparedWhatsAppUrl(url);

    // Open WhatsApp in a new tab/app so customer reviews and sends it themselves
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  if (hydratedLines.length === 0) {
    return (
      <div className="bg-[#F4F5F7] min-h-[70vh] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center shadow-sm">
          <div className="w-14 h-14 rounded-xl bg-[#F97316]/10 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7 text-[#F97316]" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#222222] mb-2">
            Your Rental Basket Is Empty
          </h1>
          <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
            Add speakers, canopies, chairs, cameras, lighting, generators, or catering gear to calculate your rental estimate and send an enquiry.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/equipment')}
            className="w-full px-5 py-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Browse Equipment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F5F7] min-h-screen py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight">
              Rental Basket &amp; Cost Estimator
            </h1>
            <p className="text-sm text-[#6B7280] mt-1">
              Review your selected equipment, choose your rental period, and send your enquiry on WhatsApp or via our website form.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/equipment')}
              className="px-4 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F4F5F7] text-sm font-medium text-[#222222] whitespace-nowrap cursor-pointer"
            >
              + Add More Equipment
            </button>
            <button
              type="button"
              onClick={clearBasket}
              className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:text-red-600 text-sm font-medium text-[#6B7280] whitespace-nowrap cursor-pointer"
            >
              Clear Basket
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Rental Dates + Line Items */}
          <div className="lg:col-span-7 space-y-6">
            {/* Rental Dates Card */}
            <section className="bg-white rounded-xl border border-[#E5E7EB] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#222222]">
                    1. Select Rental Period
                  </h2>
                </div>
                <span className="text-sm font-semibold text-[#F97316] tabular-nums">
                  {dateValidation.isValid
                    ? `${rentalDays} ${rentalDays === 1 ? 'rental day' : 'rental days'}`
                    : 'Invalid dates'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="basket-collection-date"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Collection Date <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="basket-collection-date"
                    type="date"
                    min={getTodayDateString()}
                    value={dates.collectionDate}
                    onChange={(e) => {
                      setDates({ ...dates, collectionDate: e.target.value });
                      setWhatsappErrors((prev) => ({ ...prev, collectionDate: '' }));
                    }}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] tabular-nums focus:bg-white"
                  />
                  {(dateValidation.collectionError || whatsappErrors.collectionDate) && (
                    <p className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
                      {dateValidation.collectionError || whatsappErrors.collectionDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="basket-return-date"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Return Date <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="basket-return-date"
                    type="date"
                    min={dates.collectionDate || getTodayDateString()}
                    value={dates.returnDate}
                    onChange={(e) => {
                      setDates({ ...dates, returnDate: e.target.value });
                      setWhatsappErrors((prev) => ({ ...prev, returnDate: '' }));
                    }}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] tabular-nums focus:bg-white"
                  />
                  {(dateValidation.returnError || whatsappErrors.returnDate) && (
                    <p className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
                      {dateValidation.returnError || whatsappErrors.returnDate}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-xs text-[#6B7280] mt-3 leading-relaxed">
                Rental duration is calculated as return date minus collection date (e.g., Nov 25 to Nov 26 = 1 day). Planning a weekly or monthly rental? Mention your schedule in the notes below to ask about long-term rates.
              </p>
            </section>

            {/* Basket Items List */}
            <section className="bg-white rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB] shadow-sm overflow-hidden">
              <div className="px-5 py-4 sm:px-6 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#222222]">
                  2. Selected Equipment ({hydratedLines.length})
                </h2>
              </div>

              {hydratedLines.map(({ item, quantity, lineTotal }) => (
                <div key={item.id} className="p-5 sm:p-6 flex flex-col sm:flex-row gap-4">
                  <a
                    href={`/equipment/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/equipment/${item.slug}`);
                    }}
                    className="w-full sm:w-28 h-24 rounded-lg overflow-hidden border border-[#E5E7EB] bg-[#F4F5F7] shrink-0"
                  >
                    <EquipmentImage src={item.image} alt={item.name} />
                  </a>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#6B7280]">{item.categoryLabel}</p>
                        <h3 className="font-display font-bold text-base text-[#222222]">
                          <a
                            href={`/equipment/${item.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/equipment/${item.slug}`);
                            }}
                            className="hover:text-[#F97316]"
                          >
                            {item.name}
                          </a>
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromBasket(item.id)}
                        className="p-2 text-[#6B7280] hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        aria-label={`Remove ${item.name} from basket`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm text-[#6B7280] tabular-nums">
                        <span className="font-semibold text-[#222222]">
                          {formatNaira(item.dailyPrice)}
                        </span>{' '}
                        / day · {item.availableQuantity} listed available
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="inline-flex items-center border border-[#E5E7EB] rounded-lg bg-[#F4F5F7] h-9">
                          <button
                            type="button"
                            onClick={() => handleStepQuantity(item.id, quantity - 1)}
                            className="w-9 h-9 flex items-center justify-center text-[#222222] hover:text-[#F97316] cursor-pointer"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={item.availableQuantity}
                            value={quantity}
                            onChange={(e) =>
                              handleStepQuantity(item.id, Number(e.target.value))
                            }
                            aria-label={`${item.name} quantity`}
                            className="w-12 text-center text-sm font-bold text-[#222222] bg-transparent tabular-nums focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleStepQuantity(item.id, quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center text-[#222222] hover:text-[#F97316] cursor-pointer"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right min-w-[100px]">
                          <p className="text-xs text-[#6B7280]">Line Subtotal</p>
                          <p className="font-display font-bold text-base text-[#F97316] tabular-nums">
                            {dateValidation.isValid ? formatNaira(lineTotal) : '—'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {itemErrors[item.id] && (
                      <p className="mt-2 text-xs text-red-600 font-medium" role="alert">
                        {itemErrors[item.id]}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Right Column: Cost Breakdown + Customer Details + WhatsApp & Netlify Form */}
          <div className="lg:col-span-5 space-y-6">
            {/* Cost Breakdown Summary */}
            <section className="bg-white rounded-xl border border-[#E5E7EB] p-5 sm:p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#222222] mb-4">
                Estimated Cost Breakdown
              </h2>

              <dl className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B7280]">Collection Date</dt>
                  <dd className="font-medium text-[#222222]">
                    {dates.collectionDate ? formatReadableDate(dates.collectionDate) : '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B7280]">Return Date</dt>
                  <dd className="font-medium text-[#222222]">
                    {dates.returnDate ? formatReadableDate(dates.returnDate) : '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B7280]">Rental Duration</dt>
                  <dd className="font-semibold text-[#222222] tabular-nums">
                    {dateValidation.isValid
                      ? `${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}`
                      : 'Select valid dates'}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
                  <dt className="text-[#222222] font-medium">Estimated Equipment Subtotal</dt>
                  <dd className="font-display font-bold text-[#222222] tabular-nums">
                    {dateValidation.isValid ? formatNaira(estimatedGrandTotal) : '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B7280]">Delivery Fee</dt>
                  <dd className="text-xs font-medium text-[#6B7280]">
                    Delivery fee to be confirmed
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B7280]">Refundable Deposit</dt>
                  <dd className="text-xs font-medium text-[#6B7280]">
                    Deposit to be confirmed
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#E5E7EB] flex items-baseline justify-between gap-2">
                  <dt className="font-display font-bold text-base text-[#222222]">
                    Estimated Grand Total
                    <span className="block text-[11px] font-normal text-[#6B7280]">
                      Excluding unconfirmed delivery &amp; deposit
                    </span>
                  </dt>
                  <dd className="font-display text-2xl font-bold text-[#F97316] tabular-nums">
                    {dateValidation.isValid ? formatNaira(estimatedGrandTotal) : '—'}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Customer Details & WhatsApp Enquiry */}
            <section className="bg-white rounded-xl border border-[#E5E7EB] p-5 sm:p-6 shadow-sm space-y-4">
              <h2 className="font-display text-lg font-bold text-[#222222]">
                3. Your Details &amp; WhatsApp Enquiry
              </h2>

              <div>
                <label
                  htmlFor="cust-fullname"
                  className="block text-xs font-semibold text-[#222222] mb-1"
                >
                  Full Name <span className="text-[#F97316]">*</span>
                </label>
                <input
                  id="cust-fullname"
                  type="text"
                  value={enquiryDetails.fullName}
                  onChange={(e) => {
                    setEnquiryDetails((prev) => ({ ...prev, fullName: e.target.value }));
                    setWhatsappErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] focus:bg-white"
                />
                {whatsappErrors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{whatsappErrors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cust-phone"
                  className="block text-xs font-semibold text-[#222222] mb-1"
                >
                  Phone Number <span className="text-[#F97316]">*</span>
                </label>
                <input
                  id="cust-phone"
                  type="tel"
                  value={enquiryDetails.phoneNumber}
                  onChange={(e) => {
                    setEnquiryDetails((prev) => ({ ...prev, phoneNumber: e.target.value }));
                    setWhatsappErrors((prev) => ({ ...prev, phoneNumber: '' }));
                  }}
                  placeholder="e.g. 0803 123 4567"
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] focus:bg-white"
                />
                {whatsappErrors.phoneNumber && (
                  <p className="mt-1 text-xs text-red-600">{whatsappErrors.phoneNumber}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cust-location"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    Preferred Location
                  </label>
                  <select
                    id="cust-location"
                    value={enquiryDetails.preferredLocation}
                    onChange={(e) =>
                      setEnquiryDetails((prev) => ({
                        ...prev,
                        preferredLocation: e.target.value as ServiceLocation,
                      }))
                    }
                    className="w-full h-11 px-3 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222]"
                  >
                    <option value="Ilorin">Ilorin</option>
                    <option value="Lagos">Lagos</option>
                    <option value="Osogbo">Osogbo</option>
                    <option value="Other location">Other location</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cust-method"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    Delivery or Collection
                  </label>
                  <select
                    id="cust-method"
                    value={enquiryDetails.rentalMethod}
                    onChange={(e) =>
                      setEnquiryDetails((prev) => ({
                        ...prev,
                        rentalMethod: e.target.value as RentalMethod,
                      }))
                    }
                    className="w-full h-11 px-3 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222]"
                  >
                    <option value="Request delivery">Request delivery</option>
                    <option value="Customer collection">Customer collection</option>
                  </select>
                </div>
              </div>

              {enquiryDetails.preferredLocation === 'Other location' && (
                <div>
                  <label
                    htmlFor="cust-other-loc"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    Other Location City / Town <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="cust-other-loc"
                    type="text"
                    value={enquiryDetails.otherLocationNote}
                    onChange={(e) => {
                      setEnquiryDetails((prev) => ({
                        ...prev,
                        otherLocationNote: e.target.value,
                      }));
                      setWhatsappErrors((prev) => ({ ...prev, otherLocationNote: '' }));
                    }}
                    placeholder="Enter city or town (delivery depends on confirmation)"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] focus:bg-white"
                  />
                  {whatsappErrors.otherLocationNote && (
                    <p className="mt-1 text-xs text-red-600">
                      {whatsappErrors.otherLocationNote}
                    </p>
                  )}
                </div>
              )}

              {enquiryDetails.rentalMethod === 'Request delivery' && (
                <div>
                  <label
                    htmlFor="cust-address"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    Delivery Address <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="cust-address"
                    type="text"
                    value={enquiryDetails.deliveryAddress}
                    onChange={(e) => {
                      setEnquiryDetails((prev) => ({
                        ...prev,
                        deliveryAddress: e.target.value,
                      }));
                      setWhatsappErrors((prev) => ({ ...prev, deliveryAddress: '' }));
                    }}
                    placeholder="Enter delivery street, area, or venue"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] focus:bg-white"
                  />
                  {whatsappErrors.deliveryAddress && (
                    <p className="mt-1 text-xs text-red-600">
                      {whatsappErrors.deliveryAddress}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="cust-notes"
                  className="block text-xs font-semibold text-[#222222] mb-1"
                >
                  Additional Notes or Special Requirements
                </label>
                <textarea
                  id="cust-notes"
                  rows={2}
                  value={enquiryDetails.additionalNotes}
                  onChange={(e) =>
                    setEnquiryDetails((prev) => ({
                      ...prev,
                      additionalNotes: e.target.value,
                    }))
                  }
                  placeholder="Setup timing, weekly/monthly request, or questions..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] text-sm text-[#222222] focus:bg-white"
                />
              </div>

              {Object.keys(whatsappErrors).length > 0 && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Please correct the highlighted fields before sending your enquiry.</span>
                </div>
              )}

              {/* Exact required button label: "Send rental enquiry" */}
              <button
                type="button"
                onClick={handleSendWhatsAppEnquiry}
                className="w-full h-12 px-5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Send rental enquiry</span>
              </button>

              {preparedWhatsAppUrl && (
                <div className="p-3 rounded-lg bg-[#F4F5F7] border border-[#E5E7EB] text-xs text-[#222222] space-y-1.5">
                  <p className="font-semibold">WhatsApp link ready:</p>
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F97316] font-semibold underline"
                  >
                    <span>Open WhatsApp ({BUSINESS_INFO.whatsappLocal}) to review &amp; send</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <p className="text-xs text-[#6B7280] leading-relaxed bg-[#F4F5F7] p-3 rounded-lg border border-[#E5E7EB]">
                Your rental enquiry is not a confirmed booking. RockyRent Gear will confirm availability, delivery fees, deposit requirements and final pricing through WhatsApp.
              </p>

              {/* Toggle Backup Netlify Website Form */}
              <div className="pt-2 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setShowNetlifyForm((prev) => !prev)}
                  className="text-sm font-semibold text-[#222222] hover:text-[#F97316] underline cursor-pointer"
                >
                  {showNetlifyForm
                    ? 'Hide Website Enquiry Form'
                    : 'Prefer not to use WhatsApp? Submit via Website Enquiry Form instead'}
                </button>

                {showNetlifyForm && (
                  <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                    <NetlifyEnquiryForm mode="basket" />
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
