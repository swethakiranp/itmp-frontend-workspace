import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPolicyFlowPolicyFlowModule } from '@itmp-frontend-workspace/policy-flow';
import { ClaimsManagementComponent } from './claims-management.component';

@NgModule({
  declarations: [ClaimsManagementComponent],
  imports: [CommonModule, ReactiveFormsModule, SharedPolicyFlowPolicyFlowModule],
  exports: [ClaimsManagementComponent],
})
export class ClaimsManagementModule {}
