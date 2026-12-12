import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  PolicyFlowService,
  PolicyJourneyState,
  UnderwriterDecision,
} from '@itmp-frontend-workspace/policy-flow';
import { Observable } from 'rxjs';

@Component({
  selector: 'itmp-underwriter-dashboard',
  templateUrl: './underwriter-dashboard.component.html',
  styleUrls: ['./underwriter-dashboard.component.scss'],
})
export class UnderwriterDashboardComponent implements OnInit {
  journey$!: Observable<PolicyJourneyState>;
  reviewForm!: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly policyFlow: PolicyFlowService
  ) {}

  ngOnInit(): void {
    this.journey$ = this.policyFlow.getState$();
    this.reviewForm = this.fb.group({
      notes: [
        this.policyFlow.snapshot.underwriting.notes,
        [Validators.required, Validators.minLength(5)],
      ],
    });
  }

  recordDecision(status: UnderwriterDecision['status']): void {
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }
    this.policyFlow.decideUnderwriting(status, this.reviewForm.value.notes.trim());
  }
}
