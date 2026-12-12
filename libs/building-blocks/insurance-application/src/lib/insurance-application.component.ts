import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  PolicyFlowService,
  PolicyJourneyState,
} from '@itmp-frontend-workspace/policy-flow';
import { Observable } from 'rxjs';

@Component({
  selector: 'itmp-insurance-application',
  templateUrl: './insurance-application.component.html',
  styleUrls: ['./insurance-application.component.scss'],
})
export class InsuranceApplicationComponent implements OnInit {
  applicationForm!: FormGroup;
  journey$!: Observable<PolicyJourneyState>;

  constructor(
    private readonly fb: FormBuilder,
    private readonly policyFlow: PolicyFlowService
  ) {}

  ngOnInit(): void {
    this.journey$ = this.policyFlow.getState$();
    const currentApp = this.policyFlow.snapshot.application;

    this.applicationForm = this.fb.group({
      applicantName: [currentApp.applicantName, Validators.required],
      email: [currentApp.email, [Validators.required, Validators.email]],
      passportOrNric: [currentApp.passportOrNric, Validators.required],
      declaredPreExistingOrClaims: [
        currentApp.declaredPreExistingOrClaims,
      ],
    });
  }

  backToQuote(): void {
    this.policyFlow.setStage('quote');
  }

  submitApplication(): void {
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    this.policyFlow.submitApplication({
      applicantName: this.applicationForm.value.applicantName.trim(),
      email: this.applicationForm.value.email.trim(),
      passportOrNric: this.applicationForm.value.passportOrNric.trim(),
      declaredPreExistingOrClaims: Boolean(
        this.applicationForm.value.declaredPreExistingOrClaims
      ),
    });
  }
}