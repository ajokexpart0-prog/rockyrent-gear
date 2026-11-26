export type CategoryId =
  | 'sound-audio'
  | 'event-equipment'
  | 'cameras-photography'
  | 'lighting-equipment'
  | 'generators-power'
  | 'tools-machinery'
  | 'accessories-other';

export interface EquipmentCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface EquipmentSpec {
  label: string;
  value: string;
}

export type Model3DKey = 'pa_speaker' | 'generator' | 'led_kit' | 'canopy_setup';

export interface EquipmentItem {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  dailyPrice: number;
  priceUnitLabel?: string;
  availableQuantity: number;
  shortDescription: string;
  fullDescription: string;
  image: string;
  galleryImages?: string[];
  isIllustrativePhoto?: boolean;
  isPopular?: boolean;
  isFeatured?: boolean;
  specifications: EquipmentSpec[];
  includedItems: string[];
  model3dKey?: Model3DKey;
}

export interface BasketItem {
  equipmentId: string;
  quantity: number;
}

export interface RentalDates {
  collectionDate: string;
  returnDate: string;
}

export type ServiceLocation = 'Ilorin' | 'Lagos' | 'Osogbo' | 'Other location';
export type RentalMethod = 'Request delivery' | 'Customer collection';

export interface EnquiryDetails {
  fullName: string;
  phoneNumber: string;
  email: string;
  preferredLocation: ServiceLocation;
  otherLocationNote: string;
  rentalMethod: RentalMethod;
  deliveryAddress: string;
  additionalNotes: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  initial: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RentalPolicy {
  id: string;
  title: string;
  summary: string;
}
