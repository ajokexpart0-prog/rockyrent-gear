import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EQUIPMENT_INVENTORY } from '../data/equipment';
import { BasketItem, EnquiryDetails, EquipmentItem, RentalDates } from '../types/rental';
import {
  getTodayDateString,
  getTomorrowDateString,
  hydrateBasket,
  HydratedBasketLine,
  validateQuantity,
  validateRentalDates,
} from '../utils/rentalMath';

const STORAGE_KEYS = {
  BASKET: 'rockyrent_basket_v1',
  DATES: 'rockyrent_dates_v1',
  ENQUIRY: 'rockyrent_enquiry_v1',
};

const DEFAULT_ENQUIRY: EnquiryDetails = {
  fullName: '',
  phoneNumber: '',
  email: '',
  preferredLocation: 'Ilorin',
  otherLocationNote: '',
  rentalMethod: 'Request delivery',
  deliveryAddress: '',
  additionalNotes: '',
};

interface AddResult {
  ok: boolean;
  error?: string;
}

interface RentalContextValue {
  basket: BasketItem[];
  hydratedLines: HydratedBasketLine[];
  totalUnitsCount: number;
  dates: RentalDates;
  rentalDays: number;
  dateValidation: ReturnType<typeof validateRentalDates>;
  estimatedGrandTotal: number;
  enquiryDetails: EnquiryDetails;
  toastMessage: string | null;
  dismissToast: () => void;
  addToBasket: (item: EquipmentItem, quantity: number) => AddResult;
  updateQuantity: (equipmentId: string, quantity: number) => AddResult;
  removeFromBasket: (equipmentId: string) => void;
  clearBasket: () => void;
  setDates: (dates: RentalDates) => void;
  setEnquiryDetails: React.Dispatch<React.SetStateAction<EnquiryDetails>>;
  getItemQuantityInBasket: (equipmentId: string) => number;
}

const RentalContext = createContext<RentalContextValue | undefined>(undefined);

function loadStoredBasket(): BasketItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BASKET);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => {
      if (!entry || typeof entry.equipmentId !== 'string' || !Number.isInteger(entry.quantity)) {
        return false;
      }
      const eq = EQUIPMENT_INVENTORY.find((item) => item.id === entry.equipmentId);
      return Boolean(eq && entry.quantity >= 1 && entry.quantity <= eq.availableQuantity);
    });
  } catch {
    return [];
  }
}

function loadStoredDates(): RentalDates {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DATES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.collectionDate === 'string' && typeof parsed.returnDate === 'string') {
        const today = getTodayDateString();
        if (parsed.collectionDate >= today && parsed.returnDate > parsed.collectionDate) {
          return parsed;
        }
      }
    }
  } catch {
    // ignore storage parse failure
  }
  return {
    collectionDate: getTodayDateString(),
    returnDate: getTomorrowDateString(),
  };
}

function loadStoredEnquiry(): EnquiryDetails {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ENQUIRY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_ENQUIRY, ...parsed };
    }
  } catch {
    // ignore storage parse failure
  }
  return DEFAULT_ENQUIRY;
}

export const RentalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [basket, setBasket] = useState<BasketItem[]>(loadStoredBasket);
  const [dates, setDatesState] = useState<RentalDates>(loadStoredDates);
  const [enquiryDetails, setEnquiryDetails] = useState<EnquiryDetails>(loadStoredEnquiry);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BASKET, JSON.stringify(basket));
    } catch {
      // ignore storage quota errors
    }
  }, [basket]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DATES, JSON.stringify(dates));
    } catch {
      // ignore storage quota errors
    }
  }, [dates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ENQUIRY, JSON.stringify(enquiryDetails));
    } catch {
      // ignore storage quota errors
    }
  }, [enquiryDetails]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const dismissToast = useCallback(() => setToastMessage(null), []);

  const getItemQuantityInBasket = useCallback(
    (equipmentId: string) => {
      const found = basket.find((b) => b.equipmentId === equipmentId);
      return found ? found.quantity : 0;
    },
    [basket]
  );

  const addToBasket = useCallback(
    (item: EquipmentItem, quantity: number): AddResult => {
      const qtyCheck = validateQuantity(quantity, item.availableQuantity);
      if (!qtyCheck.valid) {
        return { ok: false, error: qtyCheck.error ?? 'Invalid quantity.' };
      }

      const existing = basket.find((b) => b.equipmentId === item.id);
      const nextQuantity = (existing ? existing.quantity : 0) + quantity;

      if (nextQuantity > item.availableQuantity) {
        return {
          ok: false,
          error: `Only ${item.availableQuantity} units are currently listed as available. Please reduce your quantity.`,
        };
      }

      setBasket((prev) => {
        const idx = prev.findIndex((b) => b.equipmentId === item.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
          return updated;
        }
        return [...prev, { equipmentId: item.id, quantity }];
      });

      setToastMessage(
        existing
          ? `Updated ${item.name} quantity to ${nextQuantity} in your rental basket.`
          : `Added ${quantity}x ${item.name} to your rental basket.`
      );

      return { ok: true };
    },
    [basket]
  );

  const updateQuantity = useCallback((equipmentId: string, quantity: number): AddResult => {
    const item = EQUIPMENT_INVENTORY.find((eq) => eq.id === equipmentId);
    if (!item) {
      return { ok: false, error: 'Equipment item not found.' };
    }

    const qtyCheck = validateQuantity(quantity, item.availableQuantity);
    if (!qtyCheck.valid) {
      return { ok: false, error: qtyCheck.error ?? 'Invalid quantity.' };
    }

    setBasket((prev) =>
      prev.map((entry) =>
        entry.equipmentId === equipmentId ? { ...entry, quantity } : entry
      )
    );
    return { ok: true };
  }, []);

  const removeFromBasket = useCallback((equipmentId: string) => {
    setBasket((prev) => prev.filter((entry) => entry.equipmentId !== equipmentId));
  }, []);

  const clearBasket = useCallback(() => {
    setBasket([]);
  }, []);

  const setDates = useCallback((nextDates: RentalDates) => {
    setDatesState(nextDates);
  }, []);

  const dateValidation = useMemo(
    () => validateRentalDates(dates.collectionDate, dates.returnDate),
    [dates.collectionDate, dates.returnDate]
  );

  const { lines: hydratedLines, grandTotal: estimatedGrandTotal } = useMemo(
    () => hydrateBasket(basket, dateValidation.isValid ? dateValidation.rentalDays : 0),
    [basket, dateValidation.isValid, dateValidation.rentalDays]
  );

  const totalUnitsCount = useMemo(
    () => basket.reduce((sum, entry) => sum + entry.quantity, 0),
    [basket]
  );

  const value: RentalContextValue = {
    basket,
    hydratedLines,
    totalUnitsCount,
    dates,
    rentalDays: dateValidation.isValid ? dateValidation.rentalDays : 0,
    dateValidation,
    estimatedGrandTotal,
    enquiryDetails,
    toastMessage,
    dismissToast,
    addToBasket,
    updateQuantity,
    removeFromBasket,
    clearBasket,
    setDates,
    setEnquiryDetails,
    getItemQuantityInBasket,
  };

  return <RentalContext.Provider value={value}>{children}</RentalContext.Provider>;
};

export function useRental(): RentalContextValue {
  const ctx = useContext(RentalContext);
  if (!ctx) {
    throw new Error('useRental must be used within a RentalProvider');
  }
  return ctx;
}
