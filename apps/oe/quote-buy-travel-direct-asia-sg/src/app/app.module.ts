// apps/oe/quote-buy-travel-direct-asia-sg/src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { ClaimsManagementModule } from '@itmp-frontend-workspace/claims-management';
import { InsuranceApplicationModule } from '@itmp-frontend-workspace/insurance-application';
import { QuoteWizardModule } from '@itmp-frontend-workspace/quote-wizard';
import { UnderwriterDashboardModule } from '@itmp-frontend-workspace/underwriter-dashboard';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule.forRoot([]),
    QuoteWizardModule,
    InsuranceApplicationModule,
    UnderwriterDashboardModule,
    ClaimsManagementModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}