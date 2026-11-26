import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../data/equipment';
import { useRental } from '../context/RentalContext';
import { RentalMethod, ServiceLocation } from '../types/rental';
import {
  formatNaira,
  formatReadableDate,
  getTodayDateString,
  validatePhoneNumber,
} from '../utils/rentalMath';

interface NetlifyEnquiryFormProps {
  mode: 'basket' | 'contact';
}

function encodeFormData(data: Record<string, string>): string {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export const NetlifyEnquiryForm: React.FC<NetlifyEnquiryFormProps> = ({ mode }) => {
  const {
    hydratedLines,
    dates,
    setDates,
    rentalDays,
    dateValidation,
    estimatedGrandTotal,
    enquiryDetails,
    setEnquiryDetails,
    clearBasket,
  } = useRental();

  const [manualItemsNote, setManualItemsNote] = useState('');
  const [botField, setBotField] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const rentalItemsSummary = useMemo(() => {
    if (hydratedLines.length === 0) {
      return manualItemsNote.trim() || 'General equipment enquiry';
    }
    return hydratedLines
      .map(
        (line) =>
          `${line.item.name} (${formatNaira(line.item.dailyPrice)}/day, line total: ${formatNaira(
            line.lineTotal
          )})`
      )
      .join(' | ');
  }, [hydratedLines, manualItemsNote]);

  const quantitiesSummary = useMemo(() => {
    if (hydratedLines.length === 0) return 'N/A';
    return hydratedLines.map((line) => `${line.item.name}: ${line.quantity}`).join(', ');
  }, [hydratedLines]);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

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
      errors.deliveryAddress = 'Please enter a delivery address or switch to customer collection.';
    }

    if (dateValidation.collectionError) {
      errors.collectionDate = dateValidation.collectionError;
    }

    if (dateValidation.returnError) {
      errors.returnDate = dateValidation.returnError;
    }

    if (mode === 'basket' && hydratedLines.length === 0) {
      errors.basket = 'Your rental basket is currently empty. Add at least one item first.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setErrorMessage(null);

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    const locationValue =
      enquiryDetails.preferredLocation === 'Other location'
        ? `Other location (${enquiryDetails.otherLocationNote.trim()})`
        : enquiryDetails.preferredLocation;

    const payload: Record<string, string> = {
      'form-name': 'rockyrent-enquiries',
      'bot-field': botField,
      fullName: enquiryDetails.fullName.trim(),
      phoneNumber: enquiryDetails.phoneNumber.trim(),
      email: enquiryDetails.email.trim() || 'Not provided',
      preferredLocation: locationValue,
      rentalMethod: enquiryDetails.rentalMethod,
      deliveryAddress:
        enquiryDetails.rentalMethod === 'Request delivery'
          ? enquiryDetails.deliveryAddress.trim()
          : 'Customer Collection',
      collectionDate: dates.collectionDate,
      returnDate: dates.returnDate,
      rentalDuration: `${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}`,
      rentalItems: rentalItemsSummary,
      quantitiesPerItem: quantitiesSummary,
      estimatedRentalCost:
        hydratedLines.length > 0 && dateValidation.isValid
          ? formatNaira(estimatedGrandTotal)
          : 'To be quoted',
      additionalNotes: enquiryDetails.additionalNotes.trim() || 'None',
    };

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(payload),
      });

      if (!response.ok) {
        throw new Error(`Form server responded with status ${response.status}`);
      }

      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
      setErrorMessage(
        'Website form submission could not reach Netlify Forms in this preview environment. Please use the "Send rental enquiry" WhatsApp button or submit again once deployed on Netlify.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      name="rockyrent-enquiries"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <input type="hidden" name="form-name" value="rockyrent-enquiries" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out if you&apos;re human:{' '}
          <input
            name="bot-field"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
          />
        </label>
      </p>

      {/* Hidden summary fields synced for Netlify Forms */}
      <input type="hidden" name="rentalDuration" value={`${rentalDays} days`} />
      <input type="hidden" name="rentalItems" value={rentalItemsSummary} />
      <input type="hidden" name="quantitiesPerItem" value={quantitiesSummary} />
      <input
        type="hidden"
        name="estimatedRentalCost"
        value={
          hydratedLines.length > 0 && dateValidation.isValid
            ? formatNaira(estimatedGrandTotal)
            : 'To be quoted'
        }
      />

      {fieldErrors.basket && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{fieldErrors.basket}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`nf-name-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Full Name <span className="text-[#F97316]">*</span>
          </label>
          <input
            id={`nf-name-${mode}`}
            name="fullName"
            type="text"
            required
            value={enquiryDetails.fullName}
            onChange={(e) => {
              setEnquiryDetails((prev) => ({ ...prev, fullName: e.target.value }));
              setFieldErrors((prev) => ({ ...prev, fullName: '' }));
            }}
            placeholder="e.g. Adebayo Olamide"
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] focus:border-[#F97316]"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`nf-phone-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Phone Number <span className="text-[#F97316]">*</span>
          </label>
          <input
            id={`nf-phone-${mode}`}
            name="phoneNumber"
            type="tel"
            required
            value={enquiryDetails.phoneNumber}
            onChange={(e) => {
              setEnquiryDetails((prev) => ({ ...prev, phoneNumber: e.target.value }));
              setFieldErrors((prev) => ({ ...prev, phoneNumber: '' }));
            }}
            placeholder="e.g. 0803 123 4567"
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] focus:border-[#F97316]"
          />
          {fieldErrors.phoneNumber && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.phoneNumber}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`nf-email-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Email Address <span className="text-[#6B7280] font-normal">(Optional)</span>
          </label>
          <input
            id={`nf-email-${mode}`}
            name="email"
            type="email"
            value={enquiryDetails.email}
            onChange={(e) =>
              setEnquiryDetails((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] focus:border-[#F97316]"
          />
        </div>

        <div>
          <label
            htmlFor={`nf-location-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Preferred Location <span className="text-[#F97316]">*</span>
          </label>
          <select
            id={`nf-location-${mode}`}
            name="preferredLocation"
            value={enquiryDetails.preferredLocation}
            onChange={(e) =>
              setEnquiryDetails((prev) => ({
                ...prev,
                preferredLocation: e.target.value as ServiceLocation,
              }))
            }
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] focus:border-[#F97316]"
          >
            <option value="Ilorin">Ilorin</option>
            <option value="Lagos">Lagos</option>
            <option value="Osogbo">Osogbo</option>
            <option value="Other location">Other location</option>
          </select>
        </div>
      </div>

      {enquiryDetails.preferredLocation === 'Other location' && (
        <div>
          <label
            htmlFor={`nf-other-loc-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Specify City / Area <span className="text-[#F97316]">*</span>
          </label>
          <input
            id={`nf-other-loc-${mode}`}
            type="text"
            value={enquiryDetails.otherLocationNote}
            onChange={(e) => {
              setEnquiryDetails((prev) => ({
                ...prev,
                otherLocationNote: e.target.value,
              }));
              setFieldErrors((prev) => ({ ...prev, otherLocationNote: '' }));
            }}
            placeholder="Enter your city or delivery area (delivery availability will be confirmed)"
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222]"
          />
          {fieldErrors.otherLocationNote && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.otherLocationNote}</p>
          )}
        </div>
      )}

      {/* Collection & Return Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`nf-col-date-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Collection Date <span className="text-[#F97316]">*</span>
          </label>
          <input
            id={`nf-col-date-${mode}`}
            name="collectionDate"
            type="date"
            min={getTodayDateString()}
            value={dates.collectionDate}
            onChange={(e) => {
              setDates({ ...dates, collectionDate: e.target.value });
              setFieldErrors((prev) => ({ ...prev, collectionDate: '' }));
            }}
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] tabular-nums"
          />
          {(fieldErrors.collectionDate || dateValidation.collectionError) && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.collectionDate || dateValidation.collectionError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`nf-ret-date-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Return Date <span className="text-[#F97316]">*</span>
          </label>
          <input
            id={`nf-ret-date-${mode}`}
            name="returnDate"
            type="date"
            min={dates.collectionDate || getTodayDateString()}
            value={dates.returnDate}
            onChange={(e) => {
              setDates({ ...dates, returnDate: e.target.value });
              setFieldErrors((prev) => ({ ...prev, returnDate: '' }));
            }}
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222] tabular-nums"
          />
          {(fieldErrors.returnDate || dateValidation.returnError) && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.returnDate || dateValidation.returnError}
            </p>
          )}
        </div>
      </div>

      {/* Delivery vs Collection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`nf-method-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Delivery or Pickup Preference
          </label>
          <select
            id={`nf-method-${mode}`}
            name="rentalMethod"
            value={enquiryDetails.rentalMethod}
            onChange={(e) =>
              setEnquiryDetails((prev) => ({
                ...prev,
                rentalMethod: e.target.value as RentalMethod,
              }))
            }
            className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222]"
          >
            <option value="Request delivery">Request delivery</option>
            <option value="Customer collection">Customer collection</option>
          </select>
        </div>

        {enquiryDetails.rentalMethod === 'Request delivery' && (
          <div>
            <label
              htmlFor={`nf-address-${mode}`}
              className="block text-sm font-medium text-[#222222] mb-1.5"
            >
              Delivery Address <span className="text-[#F97316]">*</span>
            </label>
            <input
              id={`nf-address-${mode}`}
              name="deliveryAddress"
              type="text"
              value={enquiryDetails.deliveryAddress}
              onChange={(e) => {
                setEnquiryDetails((prev) => ({
                  ...prev,
                  deliveryAddress: e.target.value,
                }));
                setFieldErrors((prev) => ({ ...prev, deliveryAddress: '' }));
              }}
              placeholder="Street, area, or venue landmark"
              className="w-full h-11 px-3.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222]"
            />
            {fieldErrors.deliveryAddress && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.deliveryAddress}</p>
            )}
          </div>
        )}
      </div>

      {/* Equipment summary preview or manual entry on Contact page */}
      {mode === 'contact' && hydratedLines.length === 0 ? (
        <div>
          <label
            htmlFor={`nf-items-${mode}`}
            className="block text-sm font-medium text-[#222222] mb-1.5"
          >
            Equipment Needed &amp; Quantities
          </label>
          <textarea
            id={`nf-items-${mode}`}
            rows={2}
            value={manualItemsNote}
            onChange={(e) => setManualItemsNote(e.target.value)}
            placeholder="e.g. 2x Professional PA Speaker, 50x Plastic Event Chairs, 1x Canopy Tent"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222]"
          />
        </div>
      ) : (
        <div className="p-3.5 rounded-lg bg-[#F4F5F7] border border-[#E5E7EB] text-xs text-[#222222] space-y-1">
          <div className="flex items-center justify-between font-semibold">
            <span>Basket Items Attached ({hydratedLines.length})</span>
            <span className="tabular-nums text-[#F97316]">
              {dateValidation.isValid
                ? `${rentalDays} ${rentalDays === 1 ? 'day' : 'days'} · ${formatNaira(
                    estimatedGrandTotal
                  )}`
                : 'Select valid dates'}
            </span>
          </div>
          {hydratedLines.length > 0 && (
            <p className="text-[#6B7280] leading-relaxed">
              {hydratedLines.map((l) => `${l.quantity}x ${l.item.name}`).join(', ')}
            </p>
          )}
          {dateValidation.isValid && (
            <p className="text-[#6B7280]">
              Period: {formatReadableDate(dates.collectionDate)} →{' '}
              {formatReadableDate(dates.returnDate)}
            </p>
          )}
        </div>
      )}

      <div>
        <label
          htmlFor={`nf-notes-${mode}`}
          className="block text-sm font-medium text-[#222222] mb-1.5"
        >
          Additional Notes or Special Requirements
        </label>
        <textarea
          id={`nf-notes-${mode}`}
          name="additionalNotes"
          rows={3}
          value={enquiryDetails.additionalNotes}
          onChange={(e) =>
            setEnquiryDetails((prev) => ({ ...prev, additionalNotes: e.target.value }))
          }
          placeholder="Event time, weekly/monthly rental request, venue access details, or setup questions..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#222222]"
        />
      </div>

      {submitStatus === 'success' && (
        <div
          role="status"
          className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 space-y-2"
        >
          <div className="flex items-start gap-2 font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>Your enquiry has been submitted successfully!</span>
          </div>
          <p className="text-emerald-800 text-xs leading-relaxed">
            Your rental enquiry is not a confirmed booking yet. RockyRent Gear will review availability, delivery fees, deposit requirements, and confirm details with you shortly.
          </p>
          {hydratedLines.length > 0 && (
            <button
              type="button"
              onClick={clearBasket}
              className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
            >
              Clear my rental basket now
            </button>
          )}
        </div>
      )}

      {submitStatus === 'error' && errorMessage && (
        <div
          role="alert"
          className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 space-y-2"
        >
          <div className="flex items-start gap-2 font-semibold">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span>Website Form Submission Failed</span>
          </div>
          <p className="text-xs leading-relaxed">{errorMessage}</p>
          <p className="text-xs">
            Direct WhatsApp: <span className="font-semibold">{BUSINESS_INFO.whatsappLocal}</span>
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-11 px-5 rounded-lg bg-[#222222] hover:bg-black disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{submitting ? 'Submitting Enquiry...' : 'Submit Website Enquiry Form'}</span>
      </button>
    </form>
  );
};
