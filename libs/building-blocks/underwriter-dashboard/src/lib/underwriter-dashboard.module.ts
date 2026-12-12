import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPolicyFlowPolicyFlowModule } from '@itmp-frontend-workspace/policy-flow';
import { UnderwriterDashboardComponent } from './underwriter-dashboard.component';

@NgModule({
  declarations: [UnderwriterDashboardComponent],
  imports: [CommonModule, ReactiveFormsModule, SharedPolicyFlowPolicyFlowModule],
  exports: [UnderwriterDashboardComponent],
})
export class UnderwriterDashboardModule {}
