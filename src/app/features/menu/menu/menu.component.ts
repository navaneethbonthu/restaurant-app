import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';
import { FoodItem } from 'src/app/core/models/models';
import { CartService } from 'src/app/core/services/cart.service';
import { MenuService } from 'src/app/core/services/menu.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuComponent implements OnInit {
  categories$ = this.menu.getCategories();

  searchControl = new FormControl('', { nonNullable: true });
  selectedCategory$ = new BehaviorSubject<number>(0);   // 0 = All

  private search$ = this.searchControl.valueChanges.pipe(
    debounceTime(300),
    map(v => v.trim().toLowerCase()),
    distinctUntilChanged(),
    startWith('')
  );

  items$ = combineLatest([this.menu.getItems(), this.selectedCategory$, this.search$]).pipe(
    map(([items, cat, term]) =>
      items.filter(i =>
        (cat === 0 || i.categoryId === cat) &&
        (!term || i.name.toLowerCase().includes(term) || i.description.toLowerCase().includes(term))
      )
    )
  );

  constructor(
    private menu: MenuService,
    private cart: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // coming from a Home category chip: /menu?category=2
    const id = Number(this.route.snapshot.queryParamMap.get('category'));
    if (id) { this.selectedCategory$.next(id); }
  }

  selectCategory(id: number) { this.selectedCategory$.next(id); }
  clearSearch() { this.searchControl.setValue(''); this.selectedCategory$.next(0); }
  onAdd(item: FoodItem) { this.cart.add(item); }
  trackById(_: number, x: { id: number }) { return x.id; }
}