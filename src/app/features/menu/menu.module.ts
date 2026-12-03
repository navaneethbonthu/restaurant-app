import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MenuRoutingModule } from './menu-routing.module';
import { MenuComponent } from './menu/menu.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FoodCardSkeletonComponent } from 'src/app/shared/components/food-card-skeleton/food-card-skeleton.component';


@NgModule({
  declarations: [
    MenuComponent
  ],
  imports: [
    SharedModule,
    MenuRoutingModule,
    FoodCardSkeletonComponent
]
})
export class MenuModule { }
