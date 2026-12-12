export type ProductLine = 'travel' | 'motor';

export type CoverageTier = 'essential' | 'comprehensive' | 'premier';

export type PolicyStage =
  | 'quote'
  | 'application'
  | 'underwriting'
  | 'bound'
  | 'claim';

export interface QuoteDraft {
  quoteId: string;
  productLine: ProductLine;
  destinationOrVehicle: string;
  startDate: string;
  endDate: string;
  travelersOrDrivers: number;
  tier: CoverageTier;
  estimatedPremiumSgd: number;
}

export interface PolicyApplicationData {
  applicantName: string;
  email: string;
  passportOrNric: string;
  declaredPreExistingOrClaims: boolean;
  policyNumber?: string;
}

export interface UnderwriterDecision {
  status: 'pending' | 'approved' | 'referred' | 'declined';
  notes: string;
  reviewedBy?: string;
}

export interface ClaimRecord {
  claimId: string;
  incidentDate: string;
  category: 'medical' | 'delay' | 'baggage' | 'collision';
  description: string;
  claimedAmountSgd: number;
  status: 'submitted' | 'in-review' | 'settled';
}

export interface PolicyJourneyState {
  stage: PolicyStage;
  quote: QuoteDraft;
  application: PolicyApplicationData;
  underwriting: UnderwriterDecision;
  claims: ClaimRecord[];
}