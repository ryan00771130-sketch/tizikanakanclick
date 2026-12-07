export interface PlanItem {
  name: string;
  traffic: string;
  price: string;
  resetPack: string;
  discountEligible: boolean;
}

export interface OnetimePlanItem {
  name: string;
  traffic: string;
  price: string;
  unitPrice: string;
  rule: string;
}

export interface AirportFaq {
  q: string;
  a: string;
}

export interface AirportItem {
  slug: string;
  name: string;
  affUrl: string;
  coupon: string;
  couponNote: string;
  iosCode: string;
  minMonthly: string;
  annualEntry: string;
  onetimeMin: string;
  lineType: string;
  deviceLimit: string;
  resetRule: string;
  dataStatus: "vendor" | "measured" | "unverified";
  publishStatus: "published" | "draft";
  verifiedDate: string;
  positioning?: string;
  highlights?: string[];
  caveats?: string[];
  customFaq?: AirportFaq[];
  summary: string;
  notFor: string;
  plans: PlanItem[];
  onetimePlans: OnetimePlanItem[];
}
