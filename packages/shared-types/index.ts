export type PaintBrand = 'Sherwin-Williams' | 'Benjamin Moore' | 'Valspar' | 'Custom/Local';

export type SurfaceType = 
  | 'Drywall' 
  | 'Plaster' 
  | 'Wood' 
  | 'Masonry' 
  | 'Siding' 
  | 'Decks' 
  | 'Trim' 
  | 'Doors' 
  | 'Cabinetry';

export type FinishTier = 'Economy' | 'Standard' | 'Premium';

export type PaymentMethod = 'CARD' | 'APPLE_PAY' | 'GOOGLE_PAY' | 'PLAID_ACH' | 'PHYSICAL_CHECK';

export interface BookingState {
  // Step 1: Contact & Location
  contact: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    isServiceableArea: boolean;
  };
  
  // Step 2: Measurements & Surfaces
  measurements: {
    lengthFt: number;
    widthFt: number;
    heightFt: number;
    squareFootage: number;
    surfaces: SurfaceType[];
    prepNeeds: string[];
  };

  // Step 3: Scope & Paint Selection
  scope: {
    primaryScope: string;
    finishTier: FinishTier;
    paintBrand: PaintBrand;
    customColorCode?: string;
    localStoreDetails?: string;
    addOns: string[];
  };

  // Step 4: Photo Validation
  photos: {
    id: string;
    url: string;
    fileName: string;
  }[];

  // Step 5 & 6: Dispatch & Payment
  dispatch: {
    crewId?: string;
    holdTimestamp?: string;
    selectedDateRange?: {
      startDate: string;
      endDate: string;
    };
    paymentMethod?: PaymentMethod;
  };
}
