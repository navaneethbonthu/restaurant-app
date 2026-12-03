import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map, switchMap, tap } from 'rxjs/operators';
import { FoodItem } from 'src/app/core/models/models';
import { CartService } from 'src/app/core/services/cart.service';
import { MenuService } from 'src/app/core/services/menu.service';

@Component({
  selector: 'app-item-detail',
  templateUrl: './item-detail.component.html',
  styleUrls: ['./item-detail.component.scss']
})
export class ItemDetailComponent {
  qty = 1;

  // Wrapping the item in an object separates two states:
  //   vm$ not emitted yet  -> still loading
  //   vm.item undefined    -> loaded, but the id doesn't exist
  vm$ = this.route.paramMap.pipe(
    map(p => Number(p.get('id'))),
    switchMap(id => this.menu.getItemById(id)),
    map(item => ({ item })),
    tap(() => (this.qty = 1))
  );

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private menu: MenuService,
    private cart: CartService
  ) {}

  inc() { this.qty++; }
  dec() { if (this.qty > 1) { this.qty--; } }

  addToCart(item: FoodItem) {
    this.cart.add(item, this.qty);          // shows the toast (Step 10.1)
    this.router.navigate(['/cart']);
  }

  back() { this.location.back(); }

  onImgError(e: Event) {
    (e.target as HTMLImageElement).src = 'assets/images/placeholder.jpg';
  }
}