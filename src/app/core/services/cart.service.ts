import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, FoodItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly key = 'cart';
  private _items$ = new BehaviorSubject<CartItem[]>(this.load());

  items$ = this._items$.asObservable();
  count$ = this.items$.pipe(map(list => list.reduce((s, x) => s + x.quantity, 0)));
  subtotal$ = this.items$.pipe(map(list => list.reduce((s, x) => s + x.item.price * x.quantity, 0)));

  add(item: FoodItem, qty = 1) {
    const list = this._items$.value.map(x => ({ ...x }));
    const found = list.find(x => x.item.id === item.id);
    if (found) { found.quantity += qty; } else { list.push({ item, quantity: qty }); }
    this.update(list);
  }

  increase(id: number) {
    this.update(this._items$.value.map(x =>
      x.item.id === id ? { ...x, quantity: x.quantity + 1 } : x));
  }

  decrease(id: number) {
    this.update(
      this._items$.value
        .map(x => x.item.id === id ? { ...x, quantity: x.quantity - 1 } : x)
        .filter(x => x.quantity > 0)          // removes the item at 0
    );
  }

  remove(id: number) {
    this.update(this._items$.value.filter(x => x.item.id !== id));
  }

  clear() { this.update([]); }

  getQuantity(id: number): number {
    return this._items$.value.find(x => x.item.id === id)?.quantity ?? 0;
  }

  get snapshot(): CartItem[] { return this._items$.value; }

  private update(list: CartItem[]) {
    this._items$.next(list);
    localStorage.setItem(this.key, JSON.stringify(list));
  }

  private load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(this.key) || '[]'); }
    catch { return []; }                      // corrupted data won't crash the app
  }
}