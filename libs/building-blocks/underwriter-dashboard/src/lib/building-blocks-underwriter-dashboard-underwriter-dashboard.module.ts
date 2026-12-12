import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { buildingBlocksUnderwriterDashboardUnderwriterDashboardRoutes } from './lib.routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(
      buildingBlocksUnderwriterDashboardUnderwriterDashboardRoutes
    ),
  ],
})
export class BuildingBlocksUnderwriterDashboardUnderwriterDashboardModule {}
