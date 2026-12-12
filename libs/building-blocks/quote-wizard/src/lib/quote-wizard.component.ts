import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  CoverageTier,
  PolicyFlowService,
  ProductLine,
  QuoteDraft,
} from '@itmp-frontend-workspace/policy-flow';

@Component({
  selector: 'itmp-quote-wizard',
  templateUrl: './quote-wizard.component.html',
  styleUrls: ['./quote-wizard.component.scss'],
})
export class QuoteWizardComponent implements OnInit {
  quoteForm!: FormGroup;
  currentQuote: QuoteDraft;
  readonly tiers: CoverageTier[] = ['essential', 'comprehensive', 'premier'];

  constructor(
    private readonly fb: FormBuilder,
    private readonly policyFlow: PolicyFlowService
  ) {
    this.currentQuote = this.policyFlow.snapshot.quote;
  }

  ngOnInit(): void {
    const q = this.policyFlow.snapshot.quote;
    this.quoteForm = this.fb.group({
      productLine: [q.productLine as ProductLine, Validators.required],
      destinationOrVehicle: [q.destinationOrVehicle, Validators.required],
      startDate: [q.startDate, Validators.required],
      endDate: [q.endDate, Validators.required],
      travelersOrDrivers: [
        q.travelersOrDrivers,
        [Validators.required, Validators.min(1), Validators.max(10)],
      ],
      tier: [q.tier as CoverageTier, Validators.required],
    });

    this.quoteForm.valueChanges.subscribe((values) => {
      const days = this.computeTripDays(values.startDate, values.endDate);
      this.policyFlow.updateQuote(
        {
          productLine: values.productLine,
          destinationOrVehicle: values.destinationOrVehicle,
          startDate: values.startDate,
          endDate: values.endDate,
          travelersOrDrivers: Number(values.travelersOrDrivers) || 1,
          tier: values.tier,
        },
        days
      );
      this.currentQuote = this.policyFlow.snapshot.quote;
    });
  }

  proceedToApplication(): void {
    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }
    this.policyFlow.setStage('application');
  }

  private computeTripDays(start: string, end: string): number {
    const startMs = Date.parse(start);
    const endMs = Date.parse(end);
    if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) {
      return 1;
    }
    return Math.ceil((endMs - startMs) / (1000 * 60 * 60 * 24));
  }
}