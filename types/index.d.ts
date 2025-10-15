declare global {
  type Theme = {
    slug: string | null;
    scriptEnabled: boolean;
    script: string | null;
    confirmationScriptEnabled: boolean;
    confirmationScript: string | null;
    gAnalyticsEnabled: boolean;
    gAnalyticsId: string | null;
    gtmEnabled: boolean;
    gtmID: string | null;
    abTestingScriptEnabled: boolean;
    abTestingScript: string | null;
    verificationPage: "none" | "v1" | "v2" | "v3";
    landingPage:
      | "v0"
      | "v1"
      | "v2"
      | "v3"
      | "v4"
      | "v5"
      | "v6"
      | "v7"
      | "v8"
      | "v9"
      | "v10"
      | "v11"
      | "lpo1"
      | "lpo2"
      | "unsub";
    paymentPage: "v1" | "v2" | "v3" | "v4";
    progressBar: "v1" | "v2" | "v3";
    loader: "yes" | "no";
    popup: "edit" | "convert" | "no";
    cloackingEnabled: boolean;
    products: Product[];
    email?: string;
    descriptor?: string;
    websiteTitle: string;
    favicon?: string;
    logoHeader?: string;
    logoHeaderWhite?: string;
    logoFooter?: string;
    company: {
      name: string;
      address: string;
      city: string;
      postcode: string;
      country: string;
      vatNumber: string;
      companyNumber: string;
    };
    phonePrefix?: string;
    phoneNumber?: string;
    currency: string;
  };

  type Translation = TFunction<string | "translation", undefined>;
  type PasswordSetType = "reset" | "change";
  type PasswordFormFields = {
    email: string;
    newPassword: string;
    confirmPassword: string;
  };

  type Language =
    | "en"
    | "fr"
    | "de"
    | "es"
    | "it"
    | "pt"
    | "nl"
    | "pl"
    | "cz"
    | "ro"
    | "en-US"
    | "en-GB";

  /**
   * Monuments
   */
  type TicketProduct =
    | "infant"
    | "child"
    | "adult"
    | "young"
    | "senior"
    | "group"
    | "family"
    | "disabled"
    | "student";
  type MonumentSlugs =
    | "van-gogh"
    | "empire-state"
    | "guggenheim-bilbao"
    | "guggenheim-museum"
    | "milan-cathedral"
    | "cite-sciences-industrie"
    | "colosseum"
    | "eiffel-tower"
    | "disneyland-paris"
    | "london-eye"
    | "prado"
    | "pompidou"
    | "madame-tussauds"
    | "tower-london"
    | "museum-orsay"
    | "moma-museum"
    | "louvre"
    | "notre-dame"
    | "frida-kahlo-museum"
    | "alcatraz-island"
    | "amnh-museum"
    | "mfa-museum"
    | "met-museum"
    | "sao-jorge-castle"
    | "sagrada-familia"
    | "universal-studios-florida"
    | "uffizi-galleries"
    | "maat-museum"
    | "rijksmuseum"
    | "moco-museum"
    | "heineken-experience"
    | "anne-frank-museum"
    | "pena-palace"
    | "quinta-da-regaleira"
    | "sevilla-cathedral"
    | "versailles-palace"
    | "athens-acropolis"
    | "cordoba-mosque"
    | "alhambra";

  type TicketPrice = {
    productType: TicketProduct;
    amount: {
      official: number;
      promotion: number;
    };
    ageDescription?: string;
  };
  type MonumentTicket = {
    type: string;
    description?: string;
    prices: TicketPrice[];
  };
  type MonumentTimeSlot = {
    opening: string;
    closing: string;
    lastEntrance?: string;
  };
  type Monument = {
    name: string;
    slug: MonumentSlugs;
    country: string;
    city: string;
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    currency: Currency;
    tickets: MonumentTicket[];
    timeSlots: MonumentTimeSlot[];
    bookingSlots: string;
  };

  type Customer = {
    firstName: string;
    lastName: string;
    email: string;
    gender: string;
    booking_reference: string;
    customerId: string;
    airline: string;
    flight_number: string;
    departure_date: string;
  };

  type TicketInfo = {
    productType: TicketProduct;
    quantity: number;
    subTotal: number;
    price: number;
    discount: number;
  };
  type Tickets = {
    [key in string]: TicketInfo[];
  };

  type TimeSlot = {
    opening: string;
    closing: string;
  };
  type MonumentInfo = {
    name: string;
    slug: string;
    city: string;
    country: string;
    currency: Currency;
    timeSlots: TimeSlot[];
    tickets: Tickets;
    total: number;
    date: string;
  };

  type Currency = "EUR" | "USD" | "GBP";

  export interface RequestPaymentProps {
    applicationId: string;
    token: string;
    bin: string;
    expiryMonth: string;
    expiryYear: string;
    cvv?: string;
    currency: string;
    deviceFingerprintingId?: string;
    requestChallenge?: boolean;
    ioBlackBox?: string;
  }

  type SubscriptionAcceptance = {
    accepted: boolean;
    place: "auto" | "form" | "mid1" | "mid2" | "cko1";
  };
}

export {};
