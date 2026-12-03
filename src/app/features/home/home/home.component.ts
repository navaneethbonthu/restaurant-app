import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { map } from 'rxjs/operators';
import { FoodItem } from 'src/app/core/models/models';
import { CartService } from 'src/app/core/services/cart.service';
import { MenuService } from 'src/app/core/services/menu.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {

  categories$ = this.menu.getCategories();

  // top 6 by rating
  popular$ = this.menu
    .getItems()
    .pipe(
      map((items) =>
        [...items].sort((a, b) => b.rating - a.rating).slice(0, 6),
      ),
    );

  offers = [
    { title: 'Free delivery', text: 'On orders above ₹500', color: '#e8590c' },
    { title: '5% off pizzas', text: 'Today only', color: '#2b8a3e' },
    { title: 'Try our desserts', text: 'Brownies from ₹109', color: '#862e9c' },
  ];

  constructor(
    private menu: MenuService,
    private cart: CartService,
    private toast: MessageService
  ) {}

  onAdd(item: FoodItem) {
    this.cart.add(item);
    this.toast.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: item.name,
      life: 1500,
    });
  }
  trackById(_: number, x: { id: number }) {
    return x.id;
  }
}
