import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {
  ClaimRecord,
  CoverageTier,
  PolicyApplicationData,
  PolicyJourneyState,
  PolicyStage,
  ProductLine,
  QuoteDraft,
  UnderwriterDecision,
} from './policy-flow.models';

const TIER_MULTIPLIER: Record<CoverageTier, number> = {
  essential: 1,
  comprehensive: 1.45,
  premier: 2,
};

const BASE_DAILY_RATE: Record<ProductLine, number> = {
  travel: 14,
  motor: 28,
};

@Injectable({
  providedIn: 'root',
})
export class PolicyFlowService {
  private readonly initialState: PolicyJourneyState = {
    stage: 'quote',
    quote: {
      quoteId: 'QTE-SG-1001',
      productLine: 'travel',
      destinationOrVehicle: 'Japan & South Korea',
      startDate: '2027-01-10',
      endDate: '2027-01-20',
      travelersOrDrivers: 1,
      tier: 'comprehensive',
      estimatedPremiumSgd: 203,
    },
    application: {
      applicantName: '',
      email: '',
      passportOrNric: '',
      declaredPreExistingOrClaims: false,
    },
    underwriting: {
      status: 'pending',
      notes: 'Awaiting risk evaluation.',
    },
    claims: [],
  };

  private readonly state$ = new BehaviorSubject<PolicyJourneyState>(this.initialState);

  getState$(): Observable<PolicyJourneyState> {
    return this.state$.asObservable();
  }

  get snapshot(): PolicyJourneyState {
    return this.state$.value;
  }

  setStage(stage: PolicyStage): void {
    this.state$.next({
      ...this.snapshot,
      stage,
    });
  }

  calculatePremium(
    productLine: ProductLine,
    days: number,
    units: number,
    tier: CoverageTier
  ): number {
    const safeDays = Math.max(1, days);
    const safeUnits = Math.max(1, units);
    const raw =
      BASE_DAILY_RATE[productLine] * safeDays * safeUnits * TIER_MULTIPLIER[tier];
    return Math.round(raw * 100) / 100;
  }

  updateQuote(partial: Partial<QuoteDraft>, days = 10): void {
    const nextQuote: QuoteDraft = {
      ...this.snapshot.quote,
      ...partial,
    };
    nextQuote.estimatedPremiumSgd = this.calculatePremium(
      nextQuote.productLine,
      days,
      nextQuote.travelersOrDrivers,
      nextQuote.tier
    );

    this.state$.next({
      ...this.snapshot,
      quote: nextQuote,
    });
  }

  submitApplication(appData: PolicyApplicationData): void {
    const needsReferral = appData.declaredPreExistingOrClaims;
    const generatedPolicyNumber = needsReferral
      ? undefined
      : `POL-SG-${Math.floor(100000 + Math.random() * 900000)}`;

    const nextUnderwriting: UnderwriterDecision = needsReferral
      ? {
          status: 'referred',
          notes: 'Flagged for underwriter review due to declaration response.',
        }
      : {
          status: 'approved',
          notes: 'Auto-approved under standard direct rules.',
          reviewedBy: 'Direct Rules Engine',
        };

    this.state$.next({
      ...this.snapshot,
      stage: needsReferral ? 'underwriting' : 'bound',
      application: {
        ...appData,
        policyNumber: generatedPolicyNumber,
      },
      underwriting: nextUnderwriting,
    });
  }

  decideUnderwriting(status: UnderwriterDecision['status'], notes: string): void {
    const policyNumber =
      status === 'approved'
        ? this.snapshot.application.policyNumber ??
          `POL-SG-${Math.floor(100000 + Math.random() * 900000)}`
        : undefined;

    this.state$.next({
      ...this.snapshot,
      stage: status === 'approved' ? 'bound' : 'underwriting',
      application: {
        ...this.snapshot.application,
        policyNumber,
      },
      underwriting: {
        status,
        notes,
        reviewedBy: 'Senior Underwriter (Sandbox)',
      },
    });
  }

  addClaim(claim: Omit<ClaimRecord, 'claimId' | 'status'>): void {
    const newClaim: ClaimRecord = {
      ...claim,
      claimId: `CLM-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'submitted',
    };

    this.state$.next({
      ...this.snapshot,
      stage: 'claim',
      claims: [newClaim, ...this.snapshot.claims],
    });
  }
}