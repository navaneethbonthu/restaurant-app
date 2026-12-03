import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map } from 'rxjs/operators';
import { CartService } from 'src/app/core/services/cart.service';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  items$ = this.cart.items$;
  totals$ = this.cart.subtotal$.pipe(
    map((s) => this.order.calculateTotals(s, 'delivery')),
  );

  freeAbove = this.order.FREE_DELIVERY_ABOVE;

  constructor(
    public cart: CartService,
    private order: OrderService,
  ) {}

  trackById(_: number, x: { item: { id: number } }) {
    return x.item.id;
  }
  onImgError(e: Event) {
    (e.target as HTMLImageElement).src = 'assets/images/placeholder.jpg';
  }
}
