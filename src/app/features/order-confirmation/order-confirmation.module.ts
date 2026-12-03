import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderConfirmationRoutingModule } from './order-confirmation-routing.module';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation.component';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    OrderConfirmationComponent
  ],
  imports: [
    SharedModule,
    OrderConfirmationRoutingModule
  ]
})
export class OrderConfirmationModule { }
