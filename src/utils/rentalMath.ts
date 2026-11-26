import { BUSINESS_INFO, EQUIPMENT_INVENTORY } from '../data/equipment';
import { BasketItem, EnquiryDetails, EquipmentItem, RentalDates } from '../types/rental';

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTomorrowDateString(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

export function formatReadableDate(dateStr: string): string {
  const parsed = parseLocalDate(dateStr);
  if (!parsed) return dateStr;
  return parsed.toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export interface DateValidationResult {
  isValid: boolean;
  rentalDays: number;
  collectionError: string | null;
  returnError: string | null;
}

/**
 * Calculates rental days strictly as: Return Date minus Collection Date.
 * Example: Nov 25 to Nov 26 = 1 day.
 */
export function validateRentalDates(
  collectionDate: string,
  returnDate: string
): DateValidationResult {
  const todayStr = getTodayDateString();
  const today = parseLocalDate(todayStr)!;

  if (!collectionDate) {
    return {
      isValid: false,
      rentalDays: 0,
      collectionError: 'Please select a valid collection date. Past dates are not allowed.',
      returnError: !returnDate ? 'Your return date must be later than your collection date.' : null,
    };
  }

  const col = parseLocalDate(collectionDate);
  if (!col || col.getTime() < today.getTime()) {
    return {
      isValid: false,
      rentalDays: 0,
      collectionError: 'Please select a valid collection date. Past dates are not allowed.',
      returnError: null,
    };
  }

  if (!returnDate) {
    return {
      isValid: false,
      rentalDays: 0,
      collectionError: null,
      returnError: 'Your return date must be later than your collection date.',
    };
  }

  const ret = parseLocalDate(returnDate);
  if (!ret || ret.getTime() <= col.getTime()) {
    return {
      isValid: false,
      rentalDays: 0,
      collectionError: null,
      returnError: 'Your return date must be later than your collection date.',
    };
  }

  const msPerDay = 1000 * 60 * 60 * 24;
  const rentalDays = Math.round((ret.getTime() - col.getTime()) / msPerDay);

  return {
    isValid: rentalDays >= 1,
    rentalDays,
    collectionError: null,
    returnError: null,
  };
}

export function validateQuantity(
  quantity: number,
  availableStock: number
): { valid: boolean; error: string | null } {
  if (!Number.isFinite(quantity) || !Number.isInteger(quantity) || quantity < 1) {
    return {
      valid: false,
      error: 'Please select a valid quantity within the available stock.',
    };
  }

  if (quantity > availableStock) {
    return {
      valid: false,
      error: `Only ${availableStock} units are currently listed as available. Please reduce your quantity.`,
    };
  }

  return { valid: true, error: null };
}

export function validatePhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(\+?\d{10,15})$/.test(cleaned);
}

export interface HydratedBasketLine {
  item: EquipmentItem;
  quantity: number;
  lineTotal: number;
}

export function hydrateBasket(
  basket: BasketItem[],
  rentalDays: number
): { lines: HydratedBasketLine[]; grandTotal: number } {
  const lines: HydratedBasketLine[] = [];
  let grandTotal = 0;

  for (const entry of basket) {
    const item = EQUIPMENT_INVENTORY.find((eq) => eq.id === entry.equipmentId);
    if (!item) continue;
    const lineTotal = rentalDays > 0 ? item.dailyPrice * entry.quantity * rentalDays : 0;
    grandTotal += lineTotal;
    lines.push({
      item,
      quantity: entry.quantity,
      lineTotal,
    });
  }

  return { lines, grandTotal };
}

export function buildWhatsAppMessage(params: {
  details: EnquiryDetails;
  dates: RentalDates;
  rentalDays: number;
  lines: HydratedBasketLine[];
  grandTotal: number;
}): string {
  const { details, dates, rentalDays, lines, grandTotal } = params;

  const locationDisplay =
    details.preferredLocation === 'Other location' && details.otherLocationNote.trim()
      ? `Other (${details.otherLocationNote.trim()})`
      : details.preferredLocation;

  const equipmentBlock = lines
    .map((line, idx) => {
      return `${idx + 1}. ${line.item.name}
   Quantity: ${line.quantity}
   Price per day: ${formatNaira(line.item.dailyPrice)}
   Duration: ${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}
   Item Total: ${formatNaira(line.lineTotal)}`;
    })
    .join('\n\n');

  const deliveryAddressLine =
    details.rentalMethod === 'Request delivery'
      ? `Delivery Address: ${details.deliveryAddress.trim() || 'To be provided'}`
      : 'Delivery Address: N/A (Customer Collection)';

  const notesText = details.additionalNotes.trim() || 'None specified';

  return `Hello RockyRent Gear,

I would like to make a rental enquiry.

Customer Name: ${details.fullName.trim()}
Phone: ${details.phoneNumber.trim()}
Preferred Location: ${locationDisplay}
Rental Method: ${details.rentalMethod}
${deliveryAddressLine}

Rental Period:
Collection Date: ${formatReadableDate(dates.collectionDate)}
Return Date: ${formatReadableDate(dates.returnDate)}
Rental Duration: ${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}

Equipment Requested:

${equipmentBlock}

Estimated Equipment Rental Total: ${formatNaira(grandTotal)}

Delivery Fee: To be confirmed
Deposit: To be confirmed

Additional Requirements:
${notesText}

Please confirm equipment availability, delivery charges, deposit requirements and the final booking details.

Thank you.`;
}

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
