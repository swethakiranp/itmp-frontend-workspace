import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPolicyFlowPolicyFlowModule } from '@itmp-frontend-workspace/policy-flow';
import { InsuranceApplicationComponent } from './insurance-application.component';

@NgModule({
  declarations: [InsuranceApplicationComponent],
  imports: [CommonModule, ReactiveFormsModule, SharedPolicyFlowPolicyFlowModule],
  exports: [InsuranceApplicationComponent],
})
export class InsuranceApplicationModule {}