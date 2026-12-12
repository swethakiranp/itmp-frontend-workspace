import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { buildingBlocksQuoteWizardQuoteWizardRoutes } from './lib.routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(buildingBlocksQuoteWizardQuoteWizardRoutes),
  ],
})
export class BuildingBlocksQuoteWizardQuoteWizardModule {}
