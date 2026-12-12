import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { buildingBlocksInsuranceApplicationInsuranceApplicationRoutes } from './lib.routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(
      buildingBlocksInsuranceApplicationInsuranceApplicationRoutes
    ),
  ],
})
export class BuildingBlocksInsuranceApplicationInsuranceApplicationModule {}
