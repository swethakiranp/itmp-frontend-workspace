import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  ClaimRecord,
  PolicyFlowService,
  PolicyJourneyState,
} from '@itmp-frontend-workspace/policy-flow';
import { Observable } from 'rxjs';

@Component({
  selector: 'itmp-claims-management',
  templateUrl: './claims-management.component.html',
  styleUrls: ['./claims-management.component.scss'],
})
export class ClaimsManagementComponent implements OnInit {
  journey$!: Observable<PolicyJourneyState>;
  claimForm!: FormGroup;
  readonly categories: ClaimRecord['category'][] = [
    'medical',
    'delay',
    'baggage',
    'collision',
  ];

  constructor(
    private readonly fb: FormBuilder,
    private readonly policyFlow: PolicyFlowService
  ) {}

  ngOnInit(): void {
    this.journey$ = this.policyFlow.getState$();
    this.claimForm = this.fb.group({
      incidentDate: ['2027-01-15', Validators.required],
      category: ['delay' as ClaimRecord['category'], Validators.required],
      claimedAmountSgd: [250, [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  submitClaim(): void {
    if (this.claimForm.invalid) {
      this.claimForm.markAllAsTouched();
      return;
    }

    this.policyFlow.addClaim({
      incidentDate: this.claimForm.value.incidentDate,
      category: this.claimForm.value.category,
      claimedAmountSgd: Number(this.claimForm.value.claimedAmountSgd),
      description: this.claimForm.value.description.trim(),
    });

    this.claimForm.patchValue({ description: '' });
  }
}
