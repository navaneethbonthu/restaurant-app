import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from 'src/app/core/models/models';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  selector: 'app-order-confirmation',
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.scss'],
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | null = null;

  constructor(  
    private orders: OrderService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.order = this.orders.getLastOrder(); // read from LocalStorage, so a refresh still works
    if (!this.order) {
      this.router.navigate(['/']);
    }
  }

  get eta() {
    return this.order?.type === 'delivery' ? '30-40 mins' : '15-20 mins';
  }
}
