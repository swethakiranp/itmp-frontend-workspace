// libs/building-blocks/quote-wizard/src/lib/quote-wizard.module.ts
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPolicyFlowPolicyFlowModule } from '@itmp-frontend-workspace/policy-flow';
import { QuoteWizardComponent } from './quote-wizard.component';

@NgModule({
  declarations: [QuoteWizardComponent],
  imports: [CommonModule, ReactiveFormsModule, SharedPolicyFlowPolicyFlowModule],
  exports: [QuoteWizardComponent],
})
export class QuoteWizardModule {}