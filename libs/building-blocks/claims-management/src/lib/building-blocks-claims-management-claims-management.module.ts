import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { buildingBlocksClaimsManagementClaimsManagementRoutes } from './lib.routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(buildingBlocksClaimsManagementClaimsManagementRoutes),
  ],
})
export class BuildingBlocksClaimsManagementClaimsManagementModule {}
